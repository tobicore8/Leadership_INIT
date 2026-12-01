"use client";

import { useEffect, useRef, useState } from "react";
import { involvedCast, scenarioTexts } from "@/lib/cast";
import { advance, availableOptions, choose, resolveOption, startChapter } from "@/lib/engine";
import { REFERENCES } from "@/lib/scenarios";
import type { Arrival, Chapter, GameState } from "@/lib/types";
import { Boat } from "./Boat";
import { CastPanel } from "./CastPanel";
import { EffectChips } from "./EffectChips";
import { useLocale } from "./LocaleProvider";
import { ValuePanel } from "./ValuePanel";
import { Button, Card } from "./ui";

type Phase = { kind: "decide"; arrivals: Arrival[] } | { kind: "result" };

/** Where to pick up a saved game: show the outcome if this scenario was already decided. */
function resumePhase(state: GameState): Phase {
  return state.history.length === state.index + 1 ? { kind: "result" } : { kind: "decide", arrivals: [] };
}

export function PlayScreen({
  chapter,
  title,
  initial,
  onProgress,
  onFinish,
  onBack,
}: {
  chapter: Chapter;
  /** Role title shown as the chapter title. */
  title: string;
  /** A saved game to resume; omitted for a new game. */
  initial?: GameState;
  /** Called after every change so the game can be saved on this device. */
  onProgress?: (state: GameState) => void;
  onFinish: (state: GameState) => void;
  /** Back to the role cards (progress stays saved). */
  onBack: () => void;
}) {
  const { t } = useLocale();
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [start] = useState(() => (initial ? { state: initial, arrivals: [] as Arrival[] } : startChapter(chapter)));
  const [state, setState] = useState<GameState>(start.state);
  const [phase, setPhase] = useState<Phase>(() => (initial ? resumePhase(initial) : { kind: "decide", arrivals: start.arrivals }));
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    onProgress?.(state);
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

  // Move keyboard/screen-reader focus to the new content on every phase change.
  useEffect(() => {
    headingRef.current?.focus();
  }, [phase]);

  const sc = chapter.scenarios[state.index];
  if (!sc) return null;
  const n = chapter.scenarios.length;
  const choice = phase.kind === "result" ? state.history[state.index] : undefined;
  const chosen = choice ? sc.options.find((o) => o.id === choice.optionId) : undefined;
  const available = new Set(availableOptions(state, sc).map((o) => o.id));
  const resolved = Object.fromEntries(sc.options.map((o) => [o.id, resolveOption(state, sc, o.id)]));
  const fallback = sc.options.every((o) => resolved[o.id]!.energy > state.energy);

  /** The "later" text of a delayed effect, from the current-language scenario. */
  function laterText(a: Arrival): string | undefined {
    const src = chapter.scenarios.find((s) => s.id === a.scenarioId);
    if (a.flag) return src?.callbacks.find((c) => c.flag === a.flag)?.addDelayed?.outcome;
    return src?.options.find((o) => o.id === a.optionId)?.delayed?.outcome;
  }
  const involved = involvedCast(sc.cast, phase.kind === "decide" ? scenarioTexts(sc) : [chosen?.label ?? "", chosen?.outcome ?? ""]);

  function pick(optionId: string) {
    setState(choose(state, chapter, optionId));
    setPhase({ kind: "result" });
  }

  function next() {
    if (state.capsized) return onFinish(state);
    const { state: advanced, arrivals } = advance(state, chapter);
    setState(advanced);
    if (advanced.finished || advanced.capsized) return onFinish(advanced);
    setPhase({ kind: "decide", arrivals });
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-5 py-6 lg:grid-cols-[1fr_340px]">
      <div className="flex flex-col gap-5">
        <header className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <button
              type="button"
              onClick={() => setConfirmLeave(true)}
              aria-expanded={confirmLeave}
              className="text-sm font-semibold text-water underline-offset-2 hover:underline"
            >
              {t.backToRoles}
            </button>
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">{title}</p>
          </div>
          <p className="text-sm font-semibold text-muted">{t.scenarioOf(state.index + 1, n)}</p>
        </header>
        {confirmLeave && (
          <div role="dialog" aria-labelledby="leave-title" className="rounded-xl border-2 border-water bg-card p-4 shadow-sm">
            <p id="leave-title" className="font-semibold">
              {t.leaveTitle}
            </p>
            <p className="mt-1 text-sm text-muted">{t.leaveText}</p>
            <div className="mt-3 flex gap-2">
              <Button onClick={onBack} autoFocus>
                {t.leave}
              </Button>
              <Button variant="secondary" onClick={() => setConfirmLeave(false)}>
                {t.stay}
              </Button>
            </div>
          </div>
        )}
        <ol className="flex gap-1" aria-hidden="true">
          {chapter.scenarios.map((s, i) => (
            <li key={s.id + i} className={`h-1.5 flex-1 rounded-full ${i < state.index ? "bg-water" : i === state.index ? "bg-accent" : "bg-line"}`} />
          ))}
        </ol>

        {phase.kind === "decide" && phase.arrivals.length > 0 && (
          <Card className="border-water">
            <h2 className="text-lg font-semibold">{t.consequenceTitle}</h2>
            <ul className="mt-3 flex flex-col gap-3">
              {phase.arrivals.map((a, i) => (
                <li key={i} className="border-l-4 border-water pl-3">
                  <p className="text-sm font-medium text-muted">
                    {a.kind === "delayed" ? t.consequenceDelayed(a.text) : t.consequenceEnter}
                  </p>
                  {a.kind === "delayed" ? (
                    <>
                      <p className="text-sm font-semibold">{chapter.scenarios.find((s) => s.id === a.scenarioId)?.title}</p>
                      <p className="italic">{laterText(a)}</p>
                    </>
                  ) : (
                    <p className="italic">{a.text}</p>
                  )}
                  <div className="mt-1.5">
                    <EffectChips effects={a.effects} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {phase.kind === "decide" && (
          <Card>
            <h2 ref={headingRef} tabIndex={-1} className="font-display text-xl font-semibold outline-none">
              {sc.title}
            </h2>
            <p className="mt-3 text-sm">
              <span className="font-semibold">{t.you}:</span> {sc.you}
            </p>
            <p className="mt-3 text-lg">{sc.situation}</p>
            <p className="mt-5 font-medium text-muted">{t.whatWouldYouDo}</p>
            {(state.energy === 0 || fallback) && (
              <p className="mt-2 rounded-md bg-orange-50 p-2 text-sm text-accent">{fallback && state.energy > 0 ? t.autopilotFallback : t.autopilot}</p>
            )}
            <div className="mt-3 flex flex-col gap-2">
              {sc.options.map((o) => {
                const ok = available.has(o.id);
                const r = resolved[o.id]!;
                const changedCost = r.energy !== o.energy;
                return (
                  <button
                    key={o.id}
                    type="button"
                    disabled={!ok}
                    onClick={() => pick(o.id)}
                    className="flex gap-3 rounded-lg border border-line bg-paper px-4 py-3 text-left transition-colors enabled:hover:border-water enabled:hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span className="font-bold text-water">{o.id}</span>
                    <span className="flex-1">
                      <span className="block font-semibold">{o.label}</span>
                      {o.description && <span className="mt-0.5 block text-sm text-muted">{o.description}</span>}
                      {changedCost &&
                        r.notes.map((note) => (
                          <span key={note} className="mt-1 block text-sm italic text-water">
                            {t.earlierDecision}: {note}
                          </span>
                        ))}
                      {!ok && <span className="mt-0.5 block text-sm text-down">{t.notAffordable}</span>}
                    </span>
                    <span className="flex h-fit shrink-0 flex-col items-end gap-0.5">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${r.energy === 0 ? "bg-line text-muted" : "bg-orange-100 text-accent"}`}
                      >
                        {t.energyCost(r.energy)}
                      </span>
                      {changedCost && <span className="text-xs text-muted line-through">{t.energyWas(o.energy)}</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          </Card>
        )}

        {phase.kind === "result" && choice && chosen && (
          <>
            <Card>
              <h2 ref={headingRef} tabIndex={-1} className="text-sm font-semibold uppercase tracking-wide text-accent outline-none">
                {t.yourChoice} · {sc.title}
              </h2>
              <p className="mt-2 text-xl font-semibold">
                {chosen.id}: {chosen.label}
              </p>
              <p className="mt-4 text-sm font-medium text-muted">{t.immediateEffects}</p>
              <div className="mt-2">
                <EffectChips effects={choice.effects} energy={choice.energy} />
              </div>
              {choice.notes.length > 0 && (
                <div className="mt-4 rounded-md bg-paper p-3">
                  <p className="text-sm font-medium text-muted">{t.earlierDecision}</p>
                  {choice.notes.map((note) => (
                    <p key={note} className="italic">
                      {note}
                    </p>
                  ))}
                </div>
              )}
              {chosen.outcome && (
                <>
                  <p className="mt-4 text-sm font-medium text-muted">{t.whatHappens}</p>
                  <p className="mt-1">{chosen.outcome}</p>
                </>
              )}
              {state.capsized && <CapsizeNote />}
            </Card>
            <Card>
              <h3 className="text-lg font-semibold">{t.research}</h3>
              <p className="mt-1 text-sm text-muted">
                {t.competency}: {sc.competency}
              </p>
              <p className="mt-2">{sc.debrief}</p>
              <details className="mt-3 text-sm text-muted">
                <summary className="cursor-pointer font-medium">{t.sources}</summary>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {sc.anchors.map((a) => (
                    <li key={a}>{REFERENCES[a]}</li>
                  ))}
                </ul>
              </details>
            </Card>
            {(sc.reflection || sc.tryThis) && (
              <Card className="flex flex-col gap-4">
                {sc.reflection && (
                  <div>
                    <h3 className="text-lg font-semibold">{t.askYourself}</h3>
                    <p className="mt-1 font-display text-lg italic">{sc.reflection}</p>
                  </div>
                )}
                {sc.tryThis && (
                  <div>
                    <h3 className="text-lg font-semibold">{t.tryThisMonday}</h3>
                    <p className="mt-1">{sc.tryThis}</p>
                  </div>
                )}
              </Card>
            )}
            <div>
              <Button onClick={next}>{state.capsized || state.index + 1 >= n ? t.toSummary : t.continue}</Button>
            </div>
          </>
        )}
      </div>

      <aside className="flex flex-col gap-4">
        <Boat metrics={state.metrics} capsized={state.capsized} />
        <ValuePanel metrics={state.metrics} energy={state.energy} maxEnergy={chapter.energy} />
        <CastPanel cast={sc.cast} youLine={`${t.you}: ${sc.you}`} involved={involved} />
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
