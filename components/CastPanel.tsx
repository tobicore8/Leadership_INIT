"use client";

import { useId, useState } from "react";
import { useLocale } from "./LocaleProvider";
import type { CastMember } from "@/lib/types";

// White text on each of these meets WCAG AA contrast.
const AVATAR_COLORS = ["#1f5f8b", "#b4532a", "#1d6b3a", "#6b3f99", "#8a5a00", "#a3261d"];

const SKIP = new Set(["the", "your", "dr.", "vp", "der", "die", "das", "dein", "deine", "tvůj", "tvoje"]);

/** One or two initials from a name, skipping articles and titles ("Dr. Elena Kraus" → "EK"). */
export function initialsOf(name: string): string {
  const words = name.split(/[\s&,]+/).filter((w) => w && !SKIP.has(w.toLowerCase()));
  const letters = words.slice(0, 2).map((w) => w[0]!.toUpperCase());
  return letters.join("") || "?";
}

function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" className="shrink-0">
      <circle cx="14" cy="14" r="14" fill={color} />
      <text
        x="14"
        y="14"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#ffffff"
        fontSize={initials.length > 1 ? 10 : 13}
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        {initials}
      </text>
    </svg>
  );
}

export function CastPanel({
  cast,
  youLine,
  involved,
}: {
  cast: readonly CastMember[];
  youLine: string;
  /** Ids of people mentioned in the current decision; omit to highlight nobody. */
  involved?: ReadonlySet<string>;
}) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const moreId = useId();

  return (
    <section aria-labelledby={titleId} className="rounded-lg border border-line bg-card p-3">
      <h2 id={titleId} className="text-sm font-medium text-muted">
        {t.castTitle}
      </h2>
      <div id={moreId}>
        {open && <p className="mt-2 text-sm">{youLine}</p>}
        <ul className="mt-2 flex flex-col gap-1">
          {cast.map((m, i) => {
            const active = involved?.has(m.id) ?? false;
            return (
              <li
                key={m.id}
                className={`flex items-start gap-2 rounded-md border-l-4 py-1 pl-2 pr-1 ${
                  active ? "border-accent bg-orange-50" : "border-transparent"
                }`}
              >
                <Avatar initials={initialsOf(m.name)} color={AVATAR_COLORS[i % AVATAR_COLORS.length]!} />
                <div className="min-w-0 text-sm leading-tight">
                  <p>
                    <span className="font-semibold">{m.name}</span>
                    {active && <span className="sr-only"> ({t.involvedNow})</span>}
                  </p>
                  <p className="text-muted">{m.position}</p>
                  {open && m.details && <p className="mt-0.5 text-xs">{m.details}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={moreId}
        onClick={() => setOpen((o) => !o)}
        className="mt-2 text-sm font-semibold text-water underline-offset-2 hover:underline"
      >
        {open ? t.lessInfo : t.moreInfo}
      </button>
    </section>
  );
}
