// Pure, deterministic game engine. No React, no network, no randomness.
import type {
  Echo,
  Effects,
  GameState,
  Scenario,
  Step,
  Values,
} from "./types";
import { VALUE_KEYS } from "./types";

export const MIN_VALUE = 0;
export const MAX_VALUE = 10;
export const START_VALUE = 5;
/** Trust or respect at or below this value capsizes the boat. */
export const CAPSIZE_THRESHOLD = 2;

export function clamp(n: number): number {
  return Math.min(MAX_VALUE, Math.max(MIN_VALUE, n));
}

export function initialState(scenario: Scenario): GameState {
  const firstWeek = scenario.steps[0]?.week ?? 1;
  return {
    week: firstWeek,
    values: { trust: START_VALUE, respect: START_VALUE, result: START_VALUE, roleValue: START_VALUE },
    flags: [],
    pending: [],
    history: [],
    arrived: [],
    capsized: false,
  };
}

export function applyEffects(values: Values, effects: Effects): Values {
  const next = { ...values };
  for (const key of VALUE_KEYS) {
    const delta = effects[key];
    if (delta !== undefined) next[key] = clamp(next[key] + delta);
  }
  return next;
}

export function isCapsized(values: Values): boolean {
  return values.trust <= CAPSIZE_THRESHOLD || values.respect <= CAPSIZE_THRESHOLD;
}

export function stepForWeek(scenario: Scenario, week: number): Step | undefined {
  return scenario.steps.find((s) => s.week === week);
}

/** Week of the step after the given week, or undefined if the scenario is over. */
export function nextWeek(scenario: Scenario, week: number): number | undefined {
  return scenario.steps.find((s) => s.week > week)?.week;
}

/** Text for a step: the first variant whose flag is set, else the default text. */
export function stepText(step: Step, flags: readonly string[]): string {
  return step.variants?.find((v) => flags.includes(v.flag))?.text ?? step.text;
}

export function applyChoice(state: GameState, scenario: Scenario, optionId: string): GameState {
  if (state.capsized) throw new Error("Boat has capsized; no further choices.");
  const step = stepForWeek(scenario, state.week);
  if (!step) throw new Error(`No step for week ${state.week} in scenario ${scenario.id}`);
  if (state.history.some((c) => c.week === state.week)) {
    throw new Error(`Week ${state.week} already decided`);
  }
  const option = step.options.find((o) => o.id === optionId);
  if (!option) throw new Error(`Unknown option ${optionId} in week ${state.week}`);

  const values = applyEffects(state.values, option.immediate);
  const flags = option.flag && !state.flags.includes(option.flag) ? [...state.flags, option.flag] : state.flags;
  const pending = option.delayed
    ? [
        ...state.pending,
        {
          dueWeek: option.delayed.dueWeek,
          effects: option.delayed.effects,
          echo: option.delayed.echo,
          sourceWeek: state.week,
          sourceOptionId: option.id,
        },
      ]
    : state.pending;

  return {
    ...state,
    values,
    flags,
    pending,
    history: [
      ...state.history,
      {
        week: state.week,
        stepTitle: step.title,
        optionId: option.id,
        label: option.label,
        immediate: option.immediate,
        delayed: option.delayed,
      },
    ],
    capsized: isCapsized(values),
  };
}

/**
 * Moves the game to `week`, applying every pending delayed effect that is due.
 * Returns the new state and the echo lines to show, in the order applied.
 */
export function advanceTo(state: GameState, week: number): { state: GameState; echoes: Echo[] } {
  if (week < state.week) throw new Error(`Cannot go back from week ${state.week} to ${week}`);
  const due = state.pending.filter((p) => p.dueWeek <= week);
  const pending = state.pending.filter((p) => p.dueWeek > week);

  let values = state.values;
  const echoes: Echo[] = [];
  for (const d of due) {
    values = applyEffects(values, d.effects);
    echoes.push({
      dueWeek: d.dueWeek,
      echo: d.echo,
      effects: d.effects,
      sourceWeek: d.sourceWeek,
      sourceOptionId: d.sourceOptionId,
    });
  }

  return {
    state: {
      ...state,
      week,
      values,
      pending,
      arrived: [...state.arrived, ...echoes],
      capsized: state.capsized || isCapsized(values),
    },
    echoes,
  };
}

/** True when the scenario is over: capsized, or every step has been decided. */
export function isFinished(state: GameState, scenario: Scenario): boolean {
  return state.capsized || state.history.length >= scenario.steps.length;
}
