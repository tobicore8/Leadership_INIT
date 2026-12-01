import { describe, expect, it } from "vitest";
import { LOCALES } from "./i18n";
import { getScenario, SCENARIOS } from "./scenarios";
import { ENVIRONMENTS } from "./types";

// Every choice needs a story: without an outcome text the player sees only numbers.
describe("outcome texts", () => {
  it.each(LOCALES)("%s: every option of every scenario has an outcome, in every environment", (loc) => {
    const missing: string[] = [];
    for (const id of Object.keys(SCENARIOS)) {
      for (const env of ENVIRONMENTS) {
        for (const o of getScenario(id, loc, env).options) {
          if (!o.outcome?.trim()) missing.push(`${id} ${o.id} (${env})`);
        }
      }
    }
    expect(missing).toEqual([]);
  });
});

describe("plain text", () => {
  it("scenario texts contain no markdown emphasis (the UI shows text as is)", () => {
    const hits = Object.values(SCENARIOS).filter((sc) => JSON.stringify(sc).includes("*")).map((sc) => sc.id);
    expect(hits).toEqual([]);
  });
});
