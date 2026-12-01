"use client";

import { useEffect, useRef } from "react";
import type { Chapter, GameState } from "@/lib/types";
import { Boat } from "./Boat";
import { ChapterChart } from "./ChapterChart";
import { EffectChips } from "./EffectChips";
import { useLocale } from "./LocaleProvider";
import { ValuePanel } from "./ValuePanel";
import { Button, Card } from "./ui";

/** End of a chapter: the causal path of all choices, including later consequences. No grade. */
export function ChapterSummary({
  chapter,
  title,
  state,
  onReplay,
  onAnotherRole,
}: {
  chapter: Chapter;
  title: string;
  state: GameState;
  onReplay: () => void;
  onAnotherRole: () => void;
}) {
  const { t } = useLocale();
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <div className="mx-auto grid max-w-5xl gap-5 py-6 lg:grid-cols-[1fr_340px]">
      <div className="flex flex-col gap-5">
        <header>
          <p className="text-sm font-semibold uppercase tracking-wide text-muted">{title}</p>
          <h1 ref={headingRef} tabIndex={-1} className="font-display text-3xl font-semibold outline-none">
            {state.capsized ? t.leadershipFailure : t.summaryTitle}
          </h1>
          {state.capsized && (
            <p className="mt-2 font-semibold text-down">
              {t.capsizedTitle} {t.capsizedText}
            </p>
          )}
          <p className="mt-1 text-muted">{t.summaryNoGrade}</p>
        </header>

        <Card>
          <h2 className="text-lg font-semibold">{t.yourPath}</h2>
          <ol className="mt-3 flex flex-col gap-4">
            {state.history.map((c, i) => {
              const sc = chapter.scenarios.find((s) => s.id === c.scenarioId);
              const option = sc?.options.find((o) => o.id === c.optionId);
              const entered = state.arrivals.filter((a) => a.kind === "enter" && a.scenarioId === c.scenarioId);
              const later = state.arrivals.filter((a) => a.kind === "delayed" && a.scenarioId === c.scenarioId && a.optionId === c.optionId);
              return (
                <li key={`${c.scenarioId}-${i}`} className="border-l-4 border-line pl-3">
                  <p className="text-sm font-semibold text-muted">
                    {t.scenarioOf(i + 1, chapter.scenarios.length)} · {sc?.title}
                  </p>
                  {entered.map((a, j) => (
                    <p key={j} className="mt-1 text-sm italic text-muted">
                      {t.consequenceEnter}: {a.text}
                    </p>
                  ))}
                  <p className="font-semibold">
                    {c.optionId}: {option?.label}
                  </p>
                  <div className="mt-1.5">
                    <EffectChips effects={c.effects} energy={c.energy} />
                  </div>
                  {c.notes.map((note) => (
                    <p key={note} className="mt-1.5 text-sm italic text-muted">
                      {t.earlierDecision}: {note}
                    </p>
                  ))}
                  {later.map((a, j) => (
                    <div key={j} className="mt-2 rounded-md bg-paper p-2">
                      <p className="text-sm font-medium text-muted">{t.consequenceDelayed(a.text)}</p>
                      <p className="italic">
                        {a.flag ? sc?.callbacks.find((cb) => cb.flag === a.flag)?.addDelayed?.outcome : option?.delayed?.outcome}
                      </p>
                      <div className="mt-1">
                        <EffectChips effects={a.effects} />
                      </div>
                    </div>
                  ))}
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-sm text-muted">{t.energyLeft(state.energy)}</p>
        </Card>

        <Card>
          <ChapterChart points={chartPoints(state)} />
        </Card>

        <div className="flex flex-wrap gap-3">
          <Button onClick={onReplay}>{t.replay}</Button>
          <Button variant="secondary" onClick={onAnotherRole}>
            {t.tryAnotherRole}
          </Button>
        </div>
      </div>
      <aside className="flex flex-col gap-4">
        <Boat metrics={state.metrics} capsized={state.capsized} />
        <ValuePanel metrics={state.metrics} energy={state.energy} maxEnergy={chapter.energy} />
      </aside>
    </div>
  );
}

/** Metrics at the start and after each scenario; adds the final state if the boat capsized mid-scenario. */
function chartPoints(state: GameState): GameState["timeline"] {
  const points = state.timeline.length > 0 ? [...state.timeline] : [];
  const last = points[points.length - 1];
  const m = state.metrics;
  if (!last || last.team !== m.team || last.standing !== m.standing || last.result !== m.result || points.length <= state.history.length) {
    points.push(m);
  }
  return points;
}
