import { describe, expect, it } from "vitest";
import { advanceTo, applyChoice, initialState } from "./engine";
import { EMPTY_PROFILE, hasData, hasProgress, MAX_RUNS, parseProfile, withCurrent, withFinishedRun, withIntroSeen, withName } from "./profile";
import { SCENARIOS } from "./scenarios";

const pl = SCENARIOS.project_lead;
const midGame = advanceTo(applyChoice(initialState(pl), pl, "A"), 3).state;

describe("profile storage format", () => {
  it("round-trips a game in progress through JSON", () => {
    const p = withCurrent(withName(EMPTY_PROFILE, "  Jana "), {
      role: "project_lead",
      domain: "Exterior Design",
      startedAt: "2026-12-01T10:00:00.000Z",
      state: midGame,
    });
    expect(p.name).toBe("Jana");
    expect(parseProfile(JSON.stringify(p))).toEqual(p);
  });

  it("ignores missing, broken or foreign data", () => {
    expect(parseProfile(null)).toEqual(EMPTY_PROFILE);
    expect(parseProfile("{not json")).toEqual(EMPTY_PROFILE);
    expect(parseProfile(JSON.stringify({ runs: [{ id: 1 }] }))).toEqual(EMPTY_PROFILE);
  });

  it("records finished runs newest first, capped, and clears the current game", () => {
    let p = withCurrent(EMPTY_PROFILE, { role: "senior", startedAt: "x", state: midGame });
    for (let i = 0; i < MAX_RUNS + 3; i++) {
      p = withFinishedRun(p, { role: "senior", state: midGame }, new Date(Date.UTC(2026, 11, 1, 0, i)));
    }
    expect(p.current).toBeUndefined();
    expect(p.runs).toHaveLength(MAX_RUNS);
    expect(p.runs[0]!.finishedAt > p.runs[1]!.finishedAt).toBe(true);
  });

  it("an empty name means no name", () => {
    expect(withName(EMPTY_PROFILE, "   ").name).toBeUndefined();
    expect(hasData(withName(EMPTY_PROFILE, ""))).toBe(false);
  });

  it("counts a watched intro or any game as progress, a name alone not", () => {
    expect(hasProgress(withName(EMPTY_PROFILE, "Jana"))).toBe(false);
    const seen = withIntroSeen(EMPTY_PROFILE);
    expect(hasProgress(seen)).toBe(true);
    expect(parseProfile(JSON.stringify(seen)).introSeen).toBe(true);
    expect(hasProgress(withCurrent(EMPTY_PROFILE, { role: "senior", startedAt: "x", state: midGame }))).toBe(true);
  });
});
