import type { Metrics } from "@/lib/types";
import { METRIC_KEYS } from "@/lib/types";
import { useLocale } from "./LocaleProvider";

const DANGER = 2;

export function ValuePanel({ metrics, energy, maxEnergy }: { metrics: Metrics; energy: number; maxEnergy: number }) {
  const { t } = useLocale();
  return (
    <dl className="grid grid-cols-3 gap-2">
      {METRIC_KEYS.map((k) => {
        const v = metrics[k];
        const danger = v <= DANGER;
        return (
          <div key={k} className="rounded-lg border border-line bg-card p-3" title={t.metricHints[k]}>
            <dt className="text-sm font-medium text-muted">{t.metricNames[k]}</dt>
            <dd className="mt-1 flex items-baseline gap-1">
              <span className={`text-2xl font-bold tabular-nums ${danger ? "text-down" : ""}`}>{v}</span>
              <span className="text-sm text-muted">/ 10</span>
            </dd>
            <div
              className="mt-2 h-2 rounded-full bg-paper"
              role="meter"
              aria-valuemin={0}
              aria-valuemax={10}
              aria-valuenow={v}
              aria-label={t.metricNames[k]}
            >
              <div
                className={`h-2 rounded-full transition-all duration-500 ${danger ? "bg-down" : "bg-water"}`}
                style={{ width: `${v * 10}%` }}
              />
            </div>
          </div>
        );
      })}
      <div className="col-span-3 rounded-lg border border-line bg-card p-3" title={t.energyHint}>
        <dt className="flex items-baseline justify-between text-sm font-medium text-muted">
          <span>{t.energy}</span>
          <span className="font-bold tabular-nums text-ink">
            {energy} / {maxEnergy}
          </span>
        </dt>
        <dd className="mt-2 flex flex-wrap gap-1" role="meter" aria-valuemin={0} aria-valuemax={maxEnergy} aria-valuenow={energy} aria-label={t.energy}>
          {Array.from({ length: maxEnergy }, (_, i) => (
            <span key={i} aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${i < energy ? "bg-accent" : "bg-line"}`} />
          ))}
        </dd>
        <p className="mt-2 text-xs text-muted">{t.energyHint}</p>
      </div>
    </dl>
  );
}
