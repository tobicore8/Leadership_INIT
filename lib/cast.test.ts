import { describe, expect, it } from "vitest";
import { castTerms, involvedCast, scenarioTexts } from "./cast";
import { LOCALES } from "./i18n";
import { getScenario, SCENARIOS } from "./scenarios";

describe("involvedCast", () => {
  it("finds Marek and Dr. Kraus in scenario 1", () => {
    const sc = getScenario("s01", "en");
    const ids = involvedCast(sc.cast, scenarioTexts(sc));
    expect(ids.has("marek")).toBe(true);
    expect(ids.has("kraus")).toBe(true);
  });

  it("does not match a name inside another word", () => {
    expect(involvedCast([{ id: "x", name: "Jan", position: "" }], ["Jana is quiet."]).size).toBe(0);
  });
});

describe("cast content", () => {
  const all = LOCALES.flatMap((loc) =>
    (["office", "shopfloor"] as const).flatMap((env) =>
      Object.keys(SCENARIOS).map((id) => ({ id: `${loc}/${env}/${id}`, sc: getScenario(id, loc, env) })),
    ),
  );
  it.each(all)("$id: every person is mentioned somewhere in the scenario", ({ sc }) => {
    const texts = [sc.you, sc.situation, sc.debrief, ...sc.options.flatMap((o) => [o.label, o.description ?? "", o.outcome ?? ""]), ...sc.cast.map((m) => m.details ?? ""), ...sc.callbacks.map((c) => c.note)];
    for (const m of sc.cast) expect(involvedCast([m], texts).has(m.id), `${castTerms(m).join("/")}`).toBe(true);
  });
});
