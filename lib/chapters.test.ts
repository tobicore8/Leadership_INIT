import { describe, expect, it } from "vitest";
import { chapterLabel } from "./chapterTitle";
import { getStrings, LOCALES } from "./i18n";
import { CHAPTERS, chaptersFor } from "./scenarios";
import { ENVIRONMENTS, LEVELS } from "./types";

describe("chapters per role", () => {
  it("every role has at least one chapter, numbered 1, 2, 3 … in order", () => {
    for (const env of ENVIRONMENTS)
      for (const level of LEVELS) expect(chaptersFor(env, level).map((c) => c.order)).toEqual(chaptersFor(env, level).map((_, i) => i + 1));
  });

  it("New team lead (office) has three chapters in order; the hard-parts chapters as in leadership_init_v3_hard_parts", () => {
    const defs = chaptersFor("office", "first_line");
    expect(defs.map((c) => c.id)).toEqual(["office_first", "office_first_2", "office_first_3"]);
    expect(defs[1]).toMatchObject({ scenarios: ["s26", "s27", "s28", "s32"], floating: ["s33"] });
    expect(defs[2]).toMatchObject({ scenarios: ["s29", "s30", "s31", "s34", "s35"], floating: ["s33"] });
    expect(CHAPTERS.find((c) => c.id === "office_senior")!.scenarios).toContain("s36");
  });

  it.each(LOCALES)("%s: every chapter has a title", (loc) => {
    const t = getStrings(loc);
    for (const c of CHAPTERS) expect(t.chapterTitles[c.id], c.id).toBeTruthy();
  });

  it("labels: role title alone for one chapter, role · chapter title for several", () => {
    const t = getStrings("en");
    expect(chapterLabel(t, "office_project")).toBe("Project manager without formal authority");
    expect(chapterLabel(t, "office_first_2")).toBe("New team lead · Reviews and results");
  });
});
