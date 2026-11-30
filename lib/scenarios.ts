// Loads and validates the scenarios, chapters and references, and applies
// per-locale texts. Numbers exist only in the base files (content/scenarios/sNN.json);
// locale files (content/scenarios/i18n/<locale>/sNN.json) contain texts only.
import { z } from "zod";
import chaptersJson from "@/content/chapters.json";
import referencesJson from "@/content/references.json";
import { buildChapter } from "./engine";
import type { Locale } from "./i18n";
import { BASE, TEXTS } from "./scenarioData";
import type { Chapter, ChapterDef, Environment, Level, Scenario } from "./types";

const effects = z
  .object({ team: z.number().int(), standing: z.number().int(), result: z.number().int() })
  .partial()
  .strict();
const delayed = z.object({ effects, when: z.string() }).strict();

const castSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    position: z.string(),
    details: z.string().optional(),
    aliases: z.array(z.string()).optional(),
  })
  .strict();

export const scenarioSchema = z
  .object({
    id: z.string().regex(/^s\d\d$/),
    number: z.number().int(),
    title: z.string(),
    competency: z.string(),
    anchors: z.array(z.string()).min(1),
    you: z.string(),
    situation: z.string(),
    cast: z.array(castSchema).min(1),
    options: z
      .array(
        z
          .object({
            id: z.string(),
            label: z.string(),
            description: z.string().optional(),
            effects,
            energy: z.number().int().min(0).max(3),
            delayed: delayed.optional(),
            outcome: z.string().optional(),
            flag: z.string().optional(),
          })
          .strict(),
      )
      .min(2),
    callbacks: z.array(
      z
        .object({
          flag: z.string(),
          enter: effects.optional(),
          options: z.union([z.literal("all"), z.array(z.string())]).optional(),
          add: effects.optional(),
          set: effects.optional(),
          addDelayed: delayed.optional(),
          note: z.string(),
        })
        .strict(),
    ),
    debrief: z.string(),
    floating: z.boolean(),
  })
  .strict();

const chapterSchema = z.array(
  z
    .object({
      id: z.string(),
      environment: z.enum(["office", "shopfloor"]),
      level: z.enum(["no_authority", "first_line", "senior"]),
      scenarios: z.array(z.string()).min(1),
      floating: z.array(z.string()),
    })
    .strict(),
);

/** English base scenarios by id. */
export const SCENARIOS: Record<string, Scenario> = Object.fromEntries(
  BASE.map((raw) => {
    const sc = scenarioSchema.parse(raw);
    return [sc.id, sc];
  }),
);

export const CHAPTERS: ChapterDef[] = chapterSchema.parse(chaptersJson);
export const REFERENCES: Record<string, string> = z.record(z.string(), z.string()).parse(referencesJson);

// ---- Localisation ----------------------------------------------------------

export const textsSchema = z
  .object({
    title: z.string(),
    competency: z.string(),
    you: z.string(),
    situation: z.string(),
    debrief: z.string(),
    cast: z.record(
      z.string(),
      z
        .object({ name: z.string(), position: z.string(), details: z.string().optional(), aliases: z.array(z.string()).optional() })
        .strict(),
    ),
    options: z.record(
      z.string(),
      z
        .object({ label: z.string(), description: z.string().optional(), outcome: z.string().optional(), when: z.string().optional() })
        .strict(),
    ),
    callbacks: z.record(z.string(), z.object({ note: z.string(), when: z.string().optional() }).strict()),
  })
  .strict();

export type ScenarioTexts = z.infer<typeof textsSchema>;

/** All translatable texts of a scenario (translation template and completeness tests). */
export function extractTexts(sc: Scenario): ScenarioTexts {
  return {
    title: sc.title,
    competency: sc.competency,
    you: sc.you,
    situation: sc.situation,
    debrief: sc.debrief,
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
    options: Object.fromEntries(
      sc.options.map((o) => [
        o.id,
        {
          label: o.label,
          ...(o.description !== undefined && { description: o.description }),
          ...(o.outcome !== undefined && { outcome: o.outcome }),
          ...(o.delayed && { when: o.delayed.when }),
        },
      ]),
    ),
    callbacks: Object.fromEntries(
      sc.callbacks.map((c) => [c.flag, { note: c.note, ...(c.addDelayed && { when: c.addDelayed.when }) }]),
    ),
  };
}

function need<T>(value: T | undefined, where: string): T {
  if (value === undefined) throw new Error(`Missing translation: ${where}`);
  return value;
}

/** Applies texts to a base scenario. Throws if any text is missing. */
export function localizeScenario(base: Scenario, t: ScenarioTexts, label = base.id): Scenario {
  const opt = (id: string) => need(t.options[id], `${label} options.${id}`);
  return {
    ...base,
    title: t.title,
    competency: t.competency,
    you: t.you,
    situation: t.situation,
    debrief: t.debrief,
    cast: base.cast.map((m) => {
      const c = need(t.cast[m.id], `${label} cast.${m.id}`);
      return { ...m, name: c.name, position: c.position, details: c.details, aliases: c.aliases };
    }),
    options: base.options.map((o) => {
      const ot = opt(o.id);
      return {
        ...o,
        label: ot.label,
        description: o.description !== undefined ? need(ot.description, `${label} options.${o.id}.description`) : undefined,
        outcome: o.outcome !== undefined ? need(ot.outcome, `${label} options.${o.id}.outcome`) : undefined,
        delayed: o.delayed && { ...o.delayed, when: need(ot.when, `${label} options.${o.id}.when`) },
      };
    }),
    callbacks: base.callbacks.map((c) => {
      const ct = need(t.callbacks[c.flag], `${label} callbacks.${c.flag}`);
      return {
        ...c,
        note: ct.note,
        addDelayed: c.addDelayed && { ...c.addDelayed, when: need(ct.when, `${label} callbacks.${c.flag}.when`) },
      };
    }),
  };
}

const scenarioCache = new Map<string, Scenario>();

/** A scenario in the given locale (English base if there are no texts for it). */
export function getScenario(id: string, locale: Locale): Scenario {
  const key = `${locale}:${id}`;
  let sc = scenarioCache.get(key);
  if (!sc) {
    const base = SCENARIOS[id];
    if (!base) throw new Error(`Unknown scenario ${id}`);
    const texts = TEXTS[locale]?.[id];
    sc = texts ? localizeScenario(base, textsSchema.parse(texts), key) : base;
    scenarioCache.set(key, sc);
  }
  return sc;
}

const chapterCache = new Map<string, Chapter>();

export function getChapter(id: string, locale: Locale): Chapter {
  const key = `${locale}:${id}`;
  let ch = chapterCache.get(key);
  if (!ch) {
    const def = CHAPTERS.find((c) => c.id === id);
    if (!def) throw new Error(`Unknown chapter ${id}`);
    const byId = Object.fromEntries([...def.scenarios, ...def.floating].map((s) => [s, getScenario(s, locale)]));
    ch = buildChapter(def, byId);
    chapterCache.set(key, ch);
  }
  return ch;
}

export function chapterFor(environment: Environment, level: Level): ChapterDef {
  const def = CHAPTERS.find((c) => c.environment === environment && c.level === level);
  if (!def) throw new Error(`No chapter for ${environment}/${level}`);
  return def;
}
