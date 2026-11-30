import type { Effects } from "@/lib/types";
import { METRIC_KEYS } from "@/lib/types";
import { useLocale } from "./LocaleProvider";

export function EffectChips({ effects, energy }: { effects: Effects; energy?: number }) {
  const { t } = useLocale();
  const entries = METRIC_KEYS.filter((k) => (effects[k] ?? 0) !== 0).map((k) => [k, effects[k] as number] as const);
  if (entries.length === 0 && !energy) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={t.immediateEffects}>
      {entries.map(([k, d]) => (
        <li
          key={k}
          className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${d > 0 ? "bg-green-100 text-up" : "bg-red-100 text-down"}`}
        >
          {t.metricNames[k]} {d > 0 ? `+${d}` : `−${Math.abs(d)}`}
        </li>
      ))}
      {energy ? (
        <li className="rounded-full bg-orange-100 px-2.5 py-0.5 text-sm font-semibold text-accent">
          {t.energy} −{energy}
        </li>
      ) : null}
    </ul>
  );
}
