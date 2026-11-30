import { describe, expect, it } from "vitest";
import { advanceTo, applyChoice, clamp, initialState, nextWeek, stepForWeek, stepText } from "./engine";
import { SCENARIOS } from "./scenarios";
import type { GameState, Scenario } from "./types";

const pl = SCENARIOS.project_lead;
const fl = SCENARIOS.first_line;
const sr = SCENARIOS.senior;

/** Plays a list of option ids, advancing weeks between choices like the UI does. */
function play(scenario: Scenario, choices: string[]): GameState {
  let s = initialState(scenario);
  for (const id of choices) {
    s = applyChoice(s, scenario, id);
    if (s.capsized) break;
    const next = nextWeek(scenario, s.week);
    if (next === undefined) break;
    s = advanceTo(s, next).state;
    if (s.capsized) break;
  }
  return s;
}

describe("scenario content", () => {
  it.each(Object.values(SCENARIOS))("$id has steps in weeks 1, 3, 6 with valid due weeks", (sc) => {
    expect(sc.steps.map((s) => s.week)).toEqual([1, 3, 6]);
    for (const step of sc.steps) {
      for (const o of step.options) {
        if (o.delayed) {
          expect(o.delayed.dueWeek).toBeGreaterThan(step.week);
          expect(sc.steps.some((s) => s.week === o.delayed!.dueWeek)).toBe(true);
        }
      }
    }
  });
});

describe("initial state", () => {
  it("starts every value at 5 in week 1", () => {
    const s = initialState(pl);
    expect(s.week).toBe(1);
    expect(s.values).toEqual({ trust: 5, respect: 5, result: 5, roleValue: 5 });
    expect(s.capsized).toBe(false);
  });
});

describe("applyChoice", () => {
  it("applies immediate effects and sets the flag", () => {
    const s = applyChoice(initialState(pl), pl, "A");
    expect(s.values).toEqual({ trust: 5, respect: 6, result: 7, roleValue: 5 });
    expect(s.flags).toEqual(["escalated"]);
    expect(s.history).toHaveLength(1);
  });

  it("schedules delayed effects without applying them", () => {
    const s = applyChoice(initialState(pl), pl, "A");
    expect(s.pending).toEqual([
      expect.objectContaining({ dueWeek: 3, effects: { roleValue: -3, trust: -1 }, sourceWeek: 1, sourceOptionId: "A" }),
    ]);
    expect(s.values.roleValue).toBe(5);
  });

  it("rejects unknown options and double choices", () => {
    const s = applyChoice(initialState(pl), pl, "A");
    expect(() => applyChoice(s, pl, "A")).toThrow();
    expect(() => applyChoice(initialState(pl), pl, "Z")).toThrow();
  });
});

describe("advanceTo / delayed effects", () => {
  it("delivers the week-1 escalation echo in week 3, not before", () => {
    let s = applyChoice(initialState(pl), pl, "A");
    const early = advanceTo(s, 2);
    expect(early.echoes).toHaveLength(0);
    expect(early.state.values.roleValue).toBe(5);

    const { state, echoes } = advanceTo(s, 3);
    s = state;
    expect(echoes).toHaveLength(1);
    expect(echoes[0]!.effects).toEqual({ roleValue: -3, trust: -1 });
    expect(s.values).toEqual({ trust: 4, respect: 6, result: 7, roleValue: 2 });
    expect(s.pending).toHaveLength(0);
    expect(s.week).toBe(3);
  });

  it("delivers week-3 delayed effects in week 6", () => {
    const s = play(pl, ["B", "A"]);
    expect(s.week).toBe(6);
    // B: result -1; wk3 roleValue +2 trust +1. A(wk3): roleValue +1; wk6 result +2
    expect(s.values).toEqual({ trust: 6, respect: 5, result: 6, roleValue: 8 });
    expect(s.arrived.map((e) => e.dueWeek)).toEqual([3, 6]);
  });

  it("does not deliver an effect twice", () => {
    const s = advanceTo(applyChoice(initialState(pl), pl, "A"), 3).state;
    const again = advanceTo(s, 3);
    expect(again.echoes).toHaveLength(0);
    expect(again.state.values).toEqual(s.values);
  });
});

describe("variants", () => {
  const w3 = stepForWeek(pl, 3)!;
  it("selects the variant for the set flag", () => {
    expect(stepText(w3, ["escalated"])).toMatch(/headsets/);
    expect(stepText(w3, ["understood"])).toMatch(/co-moderate/);
  });
  it("falls back to the default text", () => {
    expect(stepText(w3, [])).toMatch(/tolerance review/);
    expect(stepText(w3, ["data"])).toMatch(/tolerance review/);
  });
  it("works through play: overlap and shadow variants", () => {
    const flS = advanceTo(applyChoice(initialState(fl), fl, "A"), 3).state;
    expect(stepText(stepForWeek(fl, 3)!, flS.flags)).toMatch(/commenting/);
    const srS = applyChoice(initialState(sr), sr, "A");
    expect(stepText(stepForWeek(sr, 3)!, srS.flags)).toMatch(/something better/);
  });
});

describe("capsize rule", () => {
  it("capsizes when trust drops to 2 via a delayed effect (senior shadow draft)", () => {
    // A: result +2; wk3 trust -2 -> 3. Then wk3 A, wk6: no trust loss. Need trust <= 2.
    let s = applyChoice(initialState(sr), sr, "A");
    s = { ...s, values: { ...s.values, trust: 4 } };
    const { state } = advanceTo(s, 3);
    expect(state.values.trust).toBe(2);
    expect(state.capsized).toBe(true);
  });

  it("capsizes when respect drops to 2 via immediate effects", () => {
    // first_line: D (wk3 respect -1 -> 4), then C in week 3 is trust+1... use senior C escalation: respect -2.
    let s = applyChoice(initialState(sr), sr, "D");
    s = advanceTo(s, 3).state;
    s = { ...s, values: { ...s.values, respect: 4 } };
    s = applyChoice(s, sr, "C");
    expect(s.values.respect).toBe(2);
    expect(s.capsized).toBe(true);
  });

  it("capsizes in a real first-line playthrough and stops the scenario", () => {
    // W1 D: trust 3; wk3 respect -1 -> 4. W3 D: result +2; wk6 trust -1 -> 2, respect -1 -> 3.
    const s = play(fl, ["D", "D", "A"]);
    expect(s.capsized).toBe(true);
    expect(s.values.trust).toBe(2);
    expect(s.history).toHaveLength(2);
    expect(() => applyChoice(s, fl, "A")).toThrow();
  });

  it("does not capsize at 3", () => {
    const s = applyChoice(initialState(fl), fl, "D");
    expect(s.values.trust).toBe(3);
    expect(s.capsized).toBe(false);
  });

  it("a high result does not save the boat", () => {
    let s = applyChoice(initialState(pl), pl, "A");
    s = { ...s, values: { ...s.values, trust: 3, result: 10 } };
    s = advanceTo(s, 3).state;
    expect(s.values.result).toBe(10);
    expect(s.capsized).toBe(true);
  });
});

describe("clamping", () => {
  it("clamps to 0..10", () => {
    expect(clamp(-3)).toBe(0);
    expect(clamp(14)).toBe(10);
    let s = initialState(pl);
    s = { ...s, values: { ...s.values, result: 9, roleValue: 1 } };
    s = applyChoice(s, pl, "A");
    expect(s.values.result).toBe(10);
    s = advanceTo(s, 3).state;
    expect(s.values.roleValue).toBe(0);
  });
});
