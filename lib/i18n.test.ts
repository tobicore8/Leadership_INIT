import { describe, expect, it } from "vitest";
import { classifyByKeywords } from "./intake";
import { getStrings, LOCALES } from "./i18n";
import { loadSamples } from "./samples";
import { extractTexts, getScenario, localizeScenario, SCENARIOS } from "./scenarios";
import { ROLES } from "./types";

/** Sorted list of all key paths in an object (to compare translation completeness). */
function keyPaths(o: unknown, prefix = ""): string[] {
  if (o === null || typeof o !== "object" || Array.isArray(o)) return [prefix];
  return Object.entries(o as Record<string, unknown>).flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k)).sort();
}

describe("scenario localisation", () => {
  it("round-trips: applying the English texts gives the base scenario", () => {
    for (const r of ROLES) expect(localizeScenario(SCENARIOS[r], extractTexts(SCENARIOS[r]))).toEqual(SCENARIOS[r]);
  });

  it.each(LOCALES)("%s: every scenario has exactly the base text keys and unchanged numbers", (loc) => {
    for (const r of ROLES) {
      const sc = getScenario(r, loc);
      // Aliases are language-specific (e.g. Czech name declensions), so they are not compared.
      const texts = (s: typeof sc) => keyPaths(extractTexts(s)).filter((k) => !k.endsWith(".aliases"));
      expect(texts(sc)).toEqual(texts(SCENARIOS[r]));
      // Structure and numbers come only from the base JSON.
      const numbers = (s: typeof sc) =>
        s.steps.map((st) => st.options.map((o) => [o.id, o.immediate, o.delayed?.dueWeek, o.delayed?.effects, o.flag]));
      expect(numbers(sc)).toEqual(numbers(SCENARIOS[r]));
    }
  });
});

describe("keyword classifier in every language", () => {
  const samples = loadSamples();
  it.each(LOCALES)("%s: classifies all three samples and localises reasons", (loc) => {
    for (const r of ROLES) {
      const res = classifyByKeywords(samples[loc][r], loc);
      expect(res.role, `${loc}/${r}`).toBe(r);
      expect(res.confidence).toBeGreaterThan(0.5);
      const known = Object.values(getStrings(loc).keywordReasons);
      for (const reason of res.reasons) expect(known).toContain(reason);
    }
  });
});
