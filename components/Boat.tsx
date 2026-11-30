import { t } from "@/lib/strings";
import type { Values } from "@/lib/types";

// Placeholder; replaced by the animated SVG in step e.
export function Boat({ values, capsized }: { values: Values; capsized: boolean }) {
  return (
    <div role="img" aria-label={t.boatLabel(values.trust, values.respect, values.result, capsized)} className="h-40 rounded-xl bg-water/20" />
  );
}
