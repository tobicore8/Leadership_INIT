import { describe, expect, it } from "vitest";
import { chapterMinutes, estimateMinutes, MINUTES_PER_SCENARIO } from "./playtime";
import { CHAPTERS } from "./scenarios";

describe("estimated playing time", () => {
  it("rounds to the nearest 5 minutes, minimum 5", () => {
    expect(MINUTES_PER_SCENARIO).toBe(2);
    expect(estimateMinutes(0)).toBe(5);
    expect(estimateMinutes(1)).toBe(5);
    expect(estimateMinutes(4)).toBe(10); // 8 min
    expect(estimateMinutes(6)).toBe(10); // 12 min
    expect(estimateMinutes(9)).toBe(20); // 18 min
  });

  it("counts chapter scenarios and floating scenarios", () => {
    for (const def of CHAPTERS) {
      expect(chapterMinutes(def)).toBe(estimateMinutes(def.scenarios.length + def.floating.length));
      expect(chapterMinutes(def) % 5).toBe(0);
    }
  });
});
