import { describe, expect, it } from "vitest";
import { choose, startChapter } from "./engine";
import { EMPTY_PROFILE, hasData, hasProgress, MAX_RUNS, parseProfile, withCurrent, withEnvironment, withFinishedRun, withIntroSeen, withName } from "./profile";
import { getChapter } from "./scenarios";

const ch = getChapter("office_first", "en");
const midGame = choose(startChapter(ch).state, ch, "C");

describe("profile storage format", () => {
  it("round-trips a game in progress through JSON", () => {
    const p = withEnvironment(withCurrent(withName(EMPTY_PROFILE, "  Jana "), { chapterId: ch.id, startedAt: "2026-12-01T10:00:00.000Z", state: midGame }), "shopfloor");
    expect(p.name).toBe("Jana");
    expect(parseProfile(JSON.stringify(p))).toEqual(p);
  });

  it("ignores missing, broken or old-format data", () => {
    expect(parseProfile(null)).toEqual(EMPTY_PROFILE);
    expect(parseProfile("{not json")).toEqual(EMPTY_PROFILE);
    expect(parseProfile(JSON.stringify({ runs: [{ id: 1 }] }))).toEqual(EMPTY_PROFILE);
    // a game saved by the earlier version (roles and weeks) is not accepted
    expect(parseProfile(JSON.stringify({ current: { role: "senior", startedAt: "x", state: { week: 1 } }, runs: [] }))).toEqual(EMPTY_PROFILE);
  });

  it("records finished runs newest first, capped, and clears the current game", () => {
    let p = withCurrent(EMPTY_PROFILE, { chapterId: ch.id, startedAt: "x", state: midGame });
    for (let i = 0; i < MAX_RUNS + 3; i++) p = withFinishedRun(p, { chapterId: ch.id, state: midGame }, new Date(Date.UTC(2026, 11, 1, 0, i)));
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
    expect(hasProgress(withIntroSeen(EMPTY_PROFILE))).toBe(true);
    expect(hasProgress(withCurrent(EMPTY_PROFILE, { chapterId: ch.id, startedAt: "x", state: midGame }))).toBe(true);
  });
});
