"use client";

import { useEffect, useRef, useState } from "react";
import { advanceTo, applyChoice, initialState, nextWeek, stepForWeek, stepText } from "@/lib/engine";
import { fillText, type FillContext } from "@/lib/fill";
import { findOption } from "@/lib/scenarios";
import { useLocale } from "./LocaleProvider";
import type { Choice, Echo, GameState, Scenario } from "@/lib/types";
import { involvedCast, stepTexts } from "@/lib/cast";
import { Boat } from "./Boat";
import { CastPanel } from "./CastPanel";
import { EffectChips } from "./EffectChips";
import { ValuePanel } from "./ValuePanel";
import { Button, Card } from "./ui";

type Phase = { kind: "decide" } | { kind: "result"; choice: Choice } | { kind: "echo"; echoes: Echo[] };

/** Where to pick up a saved game: show the result of this week's choice if it was already made. */
function resumePhase(state: GameState): Phase {
  const decided = state.history.find((c) => c.week === state.week);
  return decided ? { kind: "result", choice: decided } : { kind: "decide" };
}

export function PlayScreen({
  scenario,
  context,
  initial,
  onProgress,
  onFinish,
}: {
  scenario: Scenario;
  context: FillContext;
  /** A saved game to resume; omitted for a new game. */
  initial?: GameState;
  /** Called after every change so the game can be saved on this device. */
  onProgress?: (state: GameState) => void;
  onFinish: (state: GameState) => void;
}) {
  const [state, setState] = useState<GameState>(() => initial ?? initialState(scenario));
  const [phase, setPhase] = useState<Phase>(() => (initial ? resumePhase(initial) : { kind: "decide" }));

  useEffect(() => {
    onProgress?.(state);
  }, [state]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { t, locale } = useLocale();
  const fill = (s: string) => fillText(s, scenario.role, context, locale);
  // Look texts up in the current-language scenario, so switching language mid-game works.
  const labelOf = (c: Choice) => findOption(scenario, c.week, c.optionId).option?.label ?? c.label;
  const echoOf = (e: Echo) => findOption(scenario, e.sourceWeek, e.sourceOptionId).option?.delayed?.echo ?? e.echo;

  // Move keyboard/screen-reader focus to the new content on every phase change.
  useEffect(() => {
    headingRef.current?.focus();
  }, [phase]);

  const step = stepForWeek(scenario, state.week);
  const weeks = scenario.steps.map((s) => s.week);

  // Who is mentioned in what the player currently sees.
  const visibleTexts =
    phase.kind === "decide" && step
      ? stepTexts(step, stepText(step, state.flags))
      : phase.kind === "result"
        ? [labelOf(phase.choice)]
        : phase.kind === "echo"
          ? phase.echoes.map(echoOf)
          : [];
  const involved = involvedCast(scenario.cast, visibleTexts.map(fill));

  function choose(optionId: string) {
    const next = applyChoice(state, scenario, optionId);
    setState(next);
    setPhase({ kind: "result", choice: next.history[next.history.length - 1]! });
  }

  function continueFromResult() {
    if (state.capsized) return onFinish(state);
    const nw = nextWeek(scenario, state.week);
    if (nw === undefined) return onFinish(state);
    const { state: advanced, echoes } = advanceTo(state, nw);
    setState(advanced);
    if (echoes.length > 0 || advanced.capsized) setPhase({ kind: "echo", echoes });
    else setPhase({ kind: "decide" });
  }

  function continueFromEcho() {
    if (state.capsized) return onFinish(state);
    setPhase({ kind: "decide" });
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-5 py-6 lg:grid-cols-[1fr_340px]">
      <div className="flex flex-col gap-5">
        <header className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted">{scenario.title}</p>
          <ol className="flex gap-2 text-sm" aria-label="Weeks">
            {weeks.map((w) => (
              <li
                key={w}
                aria-current={w === state.week ? "step" : undefined}
                className={`rounded-full px-3 py-1 font-semibold ${
                  w === state.week ? "bg-water text-white" : w < state.week ? "bg-line text-ink" : "border border-line text-muted"
                }`}
              >
                {t.week(w)}
              </li>
            ))}
          </ol>
        </header>

        {state.week === weeks[0] && phase.kind === "decide" && (
          <p className="text-muted">{fill(scenario.setup)}</p>
        )}

        {phase.kind === "decide" && step && (
          <Card>
            <h2 ref={headingRef} tabIndex={-1} className="text-sm font-semibold uppercase tracking-wide text-accent outline-none">
              {t.week(step.week)}
            </h2>
            <p className="mt-2 text-xl font-semibold">{fill(stepText(step, state.flags))}</p>
            <p className="mt-4 font-medium text-muted">{t.whatWouldYouDo}</p>
            <div className="mt-3 flex flex-col gap-2">
              {step.options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => choose(o.id)}
                  className="flex gap-3 rounded-lg border border-line bg-paper px-4 py-3 text-left transition-colors hover:border-water hover:bg-white"
                >
                  <span className="font-bold text-water">{o.id}</span>
                  <span>{fill(o.label)}</span>
                </button>
              ))}
            </div>
          </Card>
        )}

        {phase.kind === "result" && (
          <Card>
            <h2 ref={headingRef} tabIndex={-1} className="text-sm font-semibold uppercase tracking-wide text-accent outline-none">
              {t.yourChoice} · {t.week(phase.choice.week)}
            </h2>
            <p className="mt-2 text-xl font-semibold">{fill(labelOf(phase.choice))}</p>
            <p className="mt-4 text-sm font-medium text-muted">{t.immediateEffects}</p>
            <div className="mt-2">
              {Object.keys(phase.choice.immediate).length > 0 ? (
                <EffectChips effects={phase.choice.immediate} roleValueLabel={scenario.roleValueLabel} />
              ) : (
                <p>{t.noImmediate}</p>
              )}
            </div>
            {state.capsized && <CapsizeNote />}
            <Button className="mt-5" onClick={continueFromResult}>
              {state.capsized || nextWeek(scenario, state.week) === undefined ? t.toDebrief : t.continue}
            </Button>
          </Card>
        )}

        {phase.kind === "echo" && (
          <Card className="border-water">
            <h2 ref={headingRef} tabIndex={-1} className="text-lg font-semibold outline-none">
              {t.echoTitle(state.week)}
            </h2>
            {phase.echoes.length === 0 ? (
              <p className="mt-2">{t.noEcho}</p>
            ) : (
              <ul className="mt-3 flex flex-col gap-3">
                {phase.echoes.map((e, i) => (
                  <li key={i} className="border-l-4 border-water pl-3">
                    <p className="italic">{fill(echoOf(e))}</p>
                    <div className="mt-1.5">
                      <EffectChips effects={e.effects} roleValueLabel={scenario.roleValueLabel} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {state.capsized && <CapsizeNote />}
            <Button className="mt-5" onClick={continueFromEcho}>
              {state.capsized ? t.toDebrief : t.continue}
            </Button>
          </Card>
        )}
      </div>

      <aside className="flex flex-col gap-4">
        <Boat values={state.values} capsized={state.capsized} />
        <ValuePanel values={state.values} roleValueLabel={scenario.roleValueLabel} />
        <CastPanel
          cast={scenario.cast}
          youLine={t.youAre(t.roleNames[scenario.role], fill("{domain}"))}
          involved={involved}
        />
      </aside>
    </div>
  );
}

function CapsizeNote() {
  const { t } = useLocale();
  return (
    <div role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-down">
      <p className="font-bold">{t.capsizedTitle}</p>
      <p>{t.capsizedText}</p>
    </div>
  );
}
