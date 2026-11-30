export type Role = "project_lead" | "first_line" | "senior";
export const ROLES: readonly Role[] = ["project_lead", "first_line", "senior"] as const;

export type ValueKey = "trust" | "respect" | "result" | "roleValue";
export const VALUE_KEYS: readonly ValueKey[] = ["trust", "respect", "result", "roleValue"] as const;

export type Values = Record<ValueKey, number>;
export type Effects = Partial<Values>;

export interface DelayedSpec {
  dueWeek: number;
  effects: Effects;
  /** Narrative line shown when the effect arrives ("What you didn't see: …"). */
  echo: string;
}

export interface Option {
  id: string;
  label: string;
  immediate: Effects;
  delayed?: DelayedSpec;
  flag?: string;
}

export interface Variant {
  flag: string;
  text: string;
}

export interface Step {
  week: number;
  title: string;
  /** Default text, used when no variant matches the current flags. */
  text: string;
  variants?: Variant[];
  options: Option[];
}

export interface Debrief {
  research: string;
  sources: string[];
  counterPerspective: string;
  /** True while the counter-perspective is drafted text awaiting review. */
  counterPerspectiveDraft: boolean;
  question: string;
  groupEssential: string;
}

export interface CastMember {
  id: string;
  name: string;
  /** Shown in the avatar circle. */
  initials: string;
  /** Short job title, always shown. */
  position: string;
  /** Longer description, shown when the panel is opened. */
  details?: string;
  /** Extra words that refer to this person in scenario text (e.g. "sponsor"). */
  aliases?: string[];
}

export interface Scenario {
  id: string;
  role: Role;
  title: string;
  setup: string;
  roleValueLabel: string;
  cast: CastMember[];
  /** True while echo lines are drafted text awaiting review. */
  echoesDraft: boolean;
  steps: Step[];
  debrief: Debrief;
}

export interface DelayedEffect {
  dueWeek: number;
  effects: Effects;
  echo: string;
  /** Week and option that caused it, for the debrief causal list. */
  sourceWeek: number;
  sourceOptionId: string;
}

export interface Choice {
  week: number;
  stepTitle: string;
  optionId: string;
  label: string;
  immediate: Effects;
  delayed?: DelayedSpec;
}

export interface Echo {
  dueWeek: number;
  echo: string;
  effects: Effects;
  sourceWeek: number;
  sourceOptionId: string;
}

export interface GameState {
  week: number;
  values: Values;
  flags: string[];
  pending: DelayedEffect[];
  history: Choice[];
  /** Delayed effects that have already arrived, for the debrief. */
  arrived: Echo[];
  capsized: boolean;
}
