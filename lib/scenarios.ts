import { z } from "zod";
import type { Locale } from "./i18n";
import type { Role, Scenario } from "./types";
import projectLead from "@/content/scenarios/project_lead.json";
import firstLine from "@/content/scenarios/first_line.json";
import senior from "@/content/scenarios/senior.json";
import csProjectLead from "@/content/scenarios/i18n/cs/project_lead.json";
import csFirstLine from "@/content/scenarios/i18n/cs/first_line.json";
import csSenior from "@/content/scenarios/i18n/cs/senior.json";
import deProjectLead from "@/content/scenarios/i18n/de/project_lead.json";
import deFirstLine from "@/content/scenarios/i18n/de/first_line.json";
import deSenior from "@/content/scenarios/i18n/de/senior.json";

const effects = z
  .object({
    trust: z.number().int(),
    respect: z.number().int(),
    result: z.number().int(),
    roleValue: z.number().int(),
  })
  .partial()
  .strict();

const option = z.object({
  id: z.string(),
  label: z.string(),
  immediate: effects,
  delayed: z.object({ dueWeek: z.number().int(), effects, echo: z.string() }).optional(),
  flag: z.string().optional(),
});

export const scenarioSchema = z.object({
  id: z.string(),
  role: z.enum(["project_lead", "first_line", "senior"]),
  title: z.string(),
  setup: z.string(),
  roleValueLabel: z.string(),
  cast: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        initials: z.string().min(1).max(3),
        position: z.string(),
        details: z.string().optional(),
        aliases: z.array(z.string()).optional(),
      }),
    )
    .min(1),
  echoesDraft: z.boolean(),
  steps: z.array(
    z.object({
      week: z.number().int(),
      title: z.string(),
      text: z.string(),
      variants: z.array(z.object({ flag: z.string(), text: z.string() })).optional(),
      options: z.array(option).min(2),
    }),
  ),
  debrief: z.object({
    research: z.string(),
    sources: z.array(z.string()).min(1),
    counterPerspective: z.string(),
    counterPerspectiveDraft: z.boolean(),
    question: z.string(),
    groupEssential: z.string(),
  }),
});

/** English base scenarios: structure, numbers and English text. */
export const SCENARIOS: Record<Role, Scenario> = {
  project_lead: scenarioSchema.parse(projectLead),
  first_line: scenarioSchema.parse(firstLine),
  senior: scenarioSchema.parse(senior),
};

// ---- Localisation ----------------------------------------------------------
// Numbers and structure exist only in the base JSON. A locale overlay
// (content/scenarios/i18n/<locale>/<role>.json) holds only the texts, keyed by id.

const castTextSchema = z
  .object({ name: z.string(), position: z.string(), details: z.string().optional(), aliases: z.array(z.string()).optional() })
  .strict();

export const overlaySchema = z
  .object({
    title: z.string(),
    setup: z.string(),
    roleValueLabel: z.string(),
    cast: z.record(z.string(), castTextSchema),
    steps: z.record(
      z.string(),
      z
        .object({
          title: z.string(),
          text: z.string(),
          variants: z.record(z.string(), z.string()).optional(),
          options: z.record(z.string(), z.object({ label: z.string(), echo: z.string().optional() }).strict()),
        })
        .strict(),
    ),
    debrief: z
      .object({ research: z.string(), counterPerspective: z.string(), question: z.string(), groupEssential: z.string() })
      .strict(),
  })
  .strict();

export type ScenarioTexts = z.infer<typeof overlaySchema>;

/** All translatable texts of a scenario, in overlay shape (used as translation template and for tests). */
export function extractTexts(sc: Scenario): ScenarioTexts {
  return {
    title: sc.title,
    setup: sc.setup,
    roleValueLabel: sc.roleValueLabel,
    cast: Object.fromEntries(
      sc.cast.map((m) => [
        m.id,
        {
          name: m.name,
          position: m.position,
          ...(m.details !== undefined && { details: m.details }),
          ...(m.aliases !== undefined && { aliases: m.aliases }),
        },
      ]),
    ),
    steps: Object.fromEntries(
      sc.steps.map((st) => [
        String(st.week),
        {
          title: st.title,
          text: st.text,
          ...(st.variants && { variants: Object.fromEntries(st.variants.map((v) => [v.flag, v.text])) }),
          options: Object.fromEntries(
            st.options.map((o) => [o.id, { label: o.label, ...(o.delayed && { echo: o.delayed.echo }) }]),
          ),
        },
      ]),
    ),
    debrief: {
      research: sc.debrief.research,
      counterPerspective: sc.debrief.counterPerspective,
      question: sc.debrief.question,
      groupEssential: sc.debrief.groupEssential,
    },
  };
}

function need<T>(value: T | undefined, where: string): T {
  if (value === undefined) throw new Error(`Missing translation: ${where}`);
  return value;
}

/** Applies a text overlay to a base scenario. Throws if any text is missing. */
export function localizeScenario(base: Scenario, texts: ScenarioTexts, label = base.id): Scenario {
  return {
    ...base,
    title: texts.title,
    setup: texts.setup,
    roleValueLabel: texts.roleValueLabel,
    cast: base.cast.map((m) => {
      const c = need(texts.cast[m.id], `${label} cast.${m.id}`);
      return { ...m, name: c.name, position: c.position, details: c.details, aliases: c.aliases };
    }),
    steps: base.steps.map((st) => {
      const s = need(texts.steps[String(st.week)], `${label} steps.${st.week}`);
      return {
        ...st,
        title: s.title,
        text: s.text,
        variants: st.variants?.map((v) => ({ ...v, text: need(s.variants?.[v.flag], `${label} steps.${st.week}.variants.${v.flag}`) })),
        options: st.options.map((o) => {
          const ot = need(s.options[o.id], `${label} steps.${st.week}.options.${o.id}`);
          return {
            ...o,
            label: ot.label,
            delayed: o.delayed && {
              ...o.delayed,
              echo: need(ot.echo, `${label} steps.${st.week}.options.${o.id}.echo`),
            },
          };
        }),
      };
    }),
    debrief: { ...base.debrief, ...texts.debrief },
  };
}

const OVERLAYS: Partial<Record<Locale, Record<Role, unknown>>> = {
  cs: { project_lead: csProjectLead, first_line: csFirstLine, senior: csSenior },
  de: { project_lead: deProjectLead, first_line: deFirstLine, senior: deSenior },
};

const cache = new Map<string, Scenario>();

/** The scenario for a role in the given locale (English base if no overlay). */
export function getScenario(role: Role, locale: Locale): Scenario {
  const key = `${locale}:${role}`;
  let sc = cache.get(key);
  if (!sc) {
    const overlay = OVERLAYS[locale]?.[role];
    sc = overlay ? localizeScenario(SCENARIOS[role], overlaySchema.parse(overlay), key) : SCENARIOS[role];
    cache.set(key, sc);
  }
  return sc;
}

/** Looks up an option by week and id (to show history in the current language). */
export function findOption(sc: Scenario, week: number, optionId: string) {
  const step = sc.steps.find((s) => s.week === week);
  return { step, option: step?.options.find((o) => o.id === optionId) };
}
