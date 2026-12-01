// Estimated playing time shown on the role cards.
import type { ChapterDef } from "./types";

/** Minutes one scenario takes on average. Adjust here; the role cards follow. */
export const MINUTES_PER_SCENARIO = 2;

/** Minutes for n scenarios, rounded to the nearest 5, at least 5. */
export function estimateMinutes(scenarioCount: number): number {
  return Math.max(5, Math.round((scenarioCount * MINUTES_PER_SCENARIO) / 5) * 5);
}

/** Estimated minutes for a chapter (its scenarios plus the floating ones). */
export function chapterMinutes(def: Pick<ChapterDef, "scenarios" | "floating">): number {
  return estimateMinutes(def.scenarios.length + def.floating.length);
}
