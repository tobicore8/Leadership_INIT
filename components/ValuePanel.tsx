import type { Values } from "@/lib/types";
import { VALUE_KEYS } from "@/lib/types";
import { useLocale } from "./LocaleProvider";
import { CAPSIZE_THRESHOLD } from "@/lib/engine";

export function ValuePanel({ values, roleValueLabel }: { values: Values; roleValueLabel: string }) {
  const { t } = useLocale();
  const names = t.valueNames(roleValueLabel);
  const hints = t.valueHints(roleValueLabel);
  return (
    <dl className="grid grid-cols-2 gap-3">
      {VALUE_KEYS.map((k) => {
        const v = values[k];
        const danger = (k === "trust" || k === "respect") && v <= CAPSIZE_THRESHOLD + 1;
        return (
          <div key={k} className="rounded-lg border border-line bg-card p-3" title={hints[k]}>
            <dt className="text-sm font-medium text-muted">{names[k]}</dt>
            <dd className="mt-1 flex items-baseline gap-2">
              <span className={`text-2xl font-bold tabular-nums ${danger ? "text-down" : ""}`}>{v}</span>
              <span className="text-sm text-muted">/ 10</span>
            </dd>
            <div
              className="mt-2 h-2 rounded-full bg-paper"
              role="meter"
              aria-valuemin={0}
              aria-valuemax={10}
              aria-valuenow={v}
              aria-label={names[k]}
            >
              <div
                className={`h-2 rounded-full transition-all duration-500 ${danger ? "bg-down" : "bg-water"}`}
                style={{ width: `${v * 10}%` }}
              />
            </div>
          </div>
        );
      })}
    </dl>
  );
}
