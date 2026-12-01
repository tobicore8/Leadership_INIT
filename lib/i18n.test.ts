import { describe, expect, it } from "vitest";
import { LOCALES } from "./i18n";
import { extractTexts, getChapter, getScenario, localizeScenario, SCENARIOS } from "./scenarios";
import { TEXTS } from "./scenarioData";

/** Sorted list of all key paths in an object (to compare translation completeness). */
function keyPaths(o: unknown, prefix = ""): string[] {
  if (o === null || typeof o !== "object" || Array.isArray(o)) return [prefix];
  return Object.entries(o as Record<string, unknown>).flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k)).sort();
}
const withoutAliases = (keys: string[]) => keys.filter((k) => !k.endsWith(".aliases"));

/** Scenarios whose de/cs texts come in a later task (docs/leadership_init_v3_hard_parts.md). Until then they show in English. */
const PENDING_TRANSLATION = ["s26", "s27", "s28", "s29", "s30", "s31", "s32", "s33", "s34", "s35", "s36"];

describe("scenario localisation", () => {
  it("round-trips: applying the English texts gives the base scenario", () => {
    for (const sc of Object.values(SCENARIOS)) expect(localizeScenario(sc, extractTexts(sc))).toEqual(sc);
  });

  it.each(LOCALES.filter((l) => l !== "en"))("%s: pending scenarios fall back to English; the list is removed once translated", (loc) => {
    for (const id of PENDING_TRANSLATION) {
      expect(TEXTS[loc]?.[id], `${loc}/${id} is translated now: remove it from PENDING_TRANSLATION`).toBeUndefined();
      expect(getScenario(id, loc)).toEqual(SCENARIOS[id]);
    }
  });

  it.each(LOCALES.filter((l) => l !== "en"))("%s: every scenario has a translation with exactly the base text keys", (loc) => {
    for (const id of Object.keys(SCENARIOS).filter((id) => !PENDING_TRANSLATION.includes(id))) {
      expect(TEXTS[loc]?.[id], `${loc}/${id} missing`).toBeDefined();
      const sc = getScenario(id, loc);
      expect(withoutAliases(keyPaths(extractTexts(sc))), `${loc}/${id}`).toEqual(withoutAliases(keyPaths(extractTexts(SCENARIOS[id]!))));
      // only texts change; numbers, flags and Energy stay identical
      const numbers = (s: typeof sc) => s.options.map((o) => [o.id, o.effects, o.energy, o.delayed?.effects, o.flag]);
      expect(numbers(sc)).toEqual(numbers(SCENARIOS[id]!));
      expect(sc.title).not.toBe(SCENARIOS[id]!.title);
    }
  });

  it.each(LOCALES)("%s: all chapters build", (loc) => {
    for (const id of ["office_project", "office_first", "office_senior", "shop_coordinator", "shop_meister", "shop_senior"]) {
      expect(getChapter(id, loc).scenarios.length).toBeGreaterThan(0);
    }
  });
});
