import { describe, expect, it } from "vitest";
import { involvedCast, stepTexts, castTerms } from "./cast";
import { stepForWeek, stepText } from "./engine";
import { LOCALES } from "./i18n";
import { getScenario, SCENARIOS } from "./scenarios";
import { ROLES } from "./types";

const pl = SCENARIOS.project_lead;

function involvedIn(week: number, flags: string[] = []) {
  const step = stepForWeek(pl, week)!;
  return involvedCast(pl.cast, stepTexts(step, stepText(step, flags)));
}

describe("involvedCast", () => {
  it("finds Hana and the sponsor (Director) in week 1 of the VR review", () => {
    const ids = involvedIn(1);
    expect(ids.has("hana")).toBe(true);
    expect(ids.has("director")).toBe(true);
    expect(ids.has("lukas")).toBe(false);
  });

  it("finds Lukas in week 3 option A and Tomáš with diacritics", () => {
    const ids = involvedIn(3);
    expect(ids.has("lukas")).toBe(true);
    expect(ids.has("tomas")).toBe(true);
  });

  it("does not match a name inside another word", () => {
    const ids = involvedCast([{ id: "x", name: "Jan", initials: "J", position: "" }], ["Jana is quiet."]);
    expect(ids.size).toBe(0);
  });
});

describe("cast content", () => {
  const all_ = LOCALES.flatMap((loc) => ROLES.map((r) => ({ id: `${loc}/${r}`, sc: getScenario(r, loc) })));
  it.each(all_)("every cast member of $id is mentioned in the scenario", ({ sc }) => {
    const all = [sc.setup, ...sc.steps.flatMap((s) => [s.text, ...(s.variants ?? []).map((v) => v.text), ...s.options.map((o) => o.label)])];
    for (const m of sc.cast) {
      expect(involvedCast([m], all).has(m.id), `${sc.id}: ${castTerms(m).join("/")}`).toBe(true);
    }
  });
});
