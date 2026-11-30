"use client";

import { useEffect, useRef } from "react";
import { fillText, type FillContext } from "@/lib/fill";
import { findOption } from "@/lib/scenarios";
import { useLocale } from "./LocaleProvider";
import type { GameState, Scenario } from "@/lib/types";
import { Boat } from "./Boat";
import { CastPanel } from "./CastPanel";
import { EffectChips } from "./EffectChips";
import { ValuePanel } from "./ValuePanel";
import { Button, Card } from "./ui";

export function DebriefCard({
  scenario,
  state,
  context,
  onReplay,
  onAnotherRole,
  onHome,
}: {
  scenario: Scenario;
  state: GameState;
  context: FillContext;
  onReplay: () => void;
  onAnotherRole: () => void;
  onHome: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);
  const { t, locale } = useLocale();
  const fill = (s: string) => fillText(s, scenario.role, context, locale);
  const d = scenario.debrief;

  return (
    <div className="mx-auto grid max-w-5xl gap-5 py-6 lg:grid-cols-[1fr_340px]">
      <div className="flex flex-col gap-5">
        <header>
          <p className="text-sm font-semibold uppercase tracking-wide text-muted">{scenario.title}</p>
          <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-bold outline-none">
            {t.debriefTitle}
          </h1>
          {state.capsized && (
            <p className="mt-2 font-semibold text-down">
              {t.capsizedTitle} {t.capsizedText}
            </p>
          )}
          <p className="mt-1 text-muted">{t.debriefNoGrade}</p>
        </header>

        <Card>
          <h2 className="text-lg font-semibold">{t.yourPath}</h2>
          <ol className="mt-3 flex flex-col gap-4">
            {state.history.map((c) => {
              const arrived = state.arrived.find((e) => e.sourceWeek === c.week);
              // Texts from the current-language scenario (language may have changed since playing).
              const { step, option } = findOption(scenario, c.week, c.optionId);
              return (
                <li key={c.week} className="border-l-4 border-line pl-3">
                  <p className="text-sm font-semibold text-muted">
                    {t.week(c.week)} · {fill(step?.title ?? c.stepTitle)}
                  </p>
                  <p className="font-semibold">
                    {c.optionId}: {fill(option?.label ?? c.label)}
                  </p>
                  <div className="mt-1.5">
                    <EffectChips effects={c.immediate} roleValueLabel={scenario.roleValueLabel} />
                  </div>
                  {c.delayed && (
                    <div className="mt-2 rounded-md bg-paper p-2">
                      <p className="text-sm font-medium text-muted">
                        {arrived ? t.hiddenArrivedIn(c.delayed.dueWeek) : t.hiddenNeverArrived(c.delayed.dueWeek)}
                      </p>
                      <p className="italic">{fill(option?.delayed?.echo ?? c.delayed.echo)}</p>
                      <div className="mt-1.5">
                        <EffectChips effects={c.delayed.effects} roleValueLabel={scenario.roleValueLabel} />
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold">{t.research}</h2>
          <p className="mt-2">{d.research}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
            {d.sources.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold">{t.counterPerspective}</h2>
          <p className="mt-2">{d.counterPerspective}</p>
          {d.counterPerspectiveDraft && <p className="mt-2 text-xs text-muted">{t.draftNote}</p>}
        </Card>

        <div className="grid gap-5 sm:grid-cols-2">
          <Card>
            <h2 className="text-lg font-semibold">{t.questionForYou}</h2>
            <p className="mt-2 text-lg italic">{d.question}</p>
          </Card>
          <Card>
            <h2 className="text-lg font-semibold">{t.groupEssential}</h2>
            <p className="mt-2 text-lg font-semibold text-water">{d.groupEssential}</p>
          </Card>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button onClick={onReplay}>{t.replay}</Button>
          <Button variant="secondary" onClick={onAnotherRole}>
            {t.tryAnotherRole}
          </Button>
          <Button variant="secondary" onClick={onHome}>
            {t.backHome}
          </Button>
        </div>
      </div>
      <aside className="flex flex-col gap-4">
        <Boat values={state.values} capsized={state.capsized} />
        <ValuePanel values={state.values} roleValueLabel={scenario.roleValueLabel} />
        <CastPanel cast={scenario.cast} youLine={t.youAre(t.roleNames[scenario.role], fill("{domain}"))} />
      </aside>
    </div>
  );
}
