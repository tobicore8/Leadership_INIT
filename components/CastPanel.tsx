import { t } from "@/lib/strings";
import type { CastMember } from "@/lib/types";

// White text on each of these meets WCAG AA contrast.
const AVATAR_COLORS = ["#1f5f8b", "#b4532a", "#1d6b3a", "#6b3f99", "#8a5a00", "#a3261d"];

function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" className="shrink-0">
      <circle cx="20" cy="20" r="20" fill={color} />
      <text
        x="20"
        y="20"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#ffffff"
        fontSize={initials.length > 1 ? 14 : 17}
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
  return (
    <section aria-labelledby="cast-title" className="rounded-xl border border-line bg-card p-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-1">
        <h2 id="cast-title" className="text-sm font-semibold uppercase tracking-wide text-muted">
          {t.castTitle}
        </h2>
        <p className="text-sm text-muted">{youLine}</p>
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {cast.map((m, i) => {
          const active = involved?.has(m.id) ?? false;
          return (
            <li
              key={m.id}
              className={`flex items-start gap-2 rounded-lg border p-2 transition-colors ${
                active ? "border-accent bg-orange-50" : "border-line bg-paper"
              }`}
            >
              <Avatar initials={m.initials} color={AVATAR_COLORS[i % AVATAR_COLORS.length]!} />
              <div className="min-w-0">
                <p className="font-semibold leading-tight">{m.name}</p>
                <p className="text-xs leading-snug text-muted">{m.role}</p>
                {active && <p className="mt-0.5 text-xs font-semibold text-accent">{t.involvedNow}</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
