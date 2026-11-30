import type { Effects, ValueKey } from "@/lib/types";
import { VALUE_KEYS } from "@/lib/types";
import { useLocale } from "./LocaleProvider";

export function EffectChips({ effects, roleValueLabel }: { effects: Effects; roleValueLabel: string }) {
  const { t } = useLocale();
  const names = t.valueNames(roleValueLabel);
  const entries = VALUE_KEYS.filter((k) => effects[k] !== undefined && effects[k] !== 0).map(
    (k) => [k, effects[k] as number] as [ValueKey, number],
  );
  if (entries.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Effects">
      {entries.map(([k, d]) => (
        <li
          key={k}
          className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${
            d > 0 ? "bg-green-100 text-up" : "bg-red-100 text-down"
          }`}
        >
          {names[k]} {d > 0 ? `+${d}` : `−${Math.abs(d)}`}
        </li>
      ))}
    </ul>
  );
}
