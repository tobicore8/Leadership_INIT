// On-device profile: optional first name, the game in progress and finished runs.
// Stored only in this browser (localStorage). Never sent anywhere, never contains
// the job description. Pure helpers here; reading/writing storage is in loadProfile/saveProfile.
import { z } from "zod";
import type { Environment, GameState } from "./types";

// v2: chapters of the leadership_init_v2 game system. Older saved data is ignored.
// Separate prefix per hosted copy (e.g. "dev-"), so the main and dev builds on GitHub Pages never share saved data.
export const STORAGE_PREFIX = process.env.NEXT_PUBLIC_STORAGE_PREFIX ?? "";
export const PROFILE_KEY = `${STORAGE_PREFIX}bw-profile-v2`;
export const LOCALE_KEY = `${STORAGE_PREFIX}bw-locale`;
const OLD_KEYS = [`${STORAGE_PREFIX}bw-profile-v1`];
export const MAX_RUNS = 20;

const metrics = z.object({ team: z.number(), standing: z.number(), result: z.number() });
const effects = metrics.partial();
const delayedSpec = z.object({ effects, when: z.string(), outcome: z.string().default("") });

const gameStateSchema = z.object({
  chapterId: z.string(),
  index: z.number().int().min(0),
  metrics,
  energy: z.number().int().min(0),
  flags: z.array(z.string()),
  pending: z.array(z.object({ effects, when: z.string(), scenarioId: z.string(), optionId: z.string(), flag: z.string().optional() })),
  history: z.array(
    z.object({
      scenarioId: z.string(),
      optionId: z.string(),
      energy: z.number(),
      effects,
      delayed: z.array(delayedSpec),
      notes: z.array(z.string()),
    }),
  ),
  arrivals: z.array(
    z.object({
      kind: z.enum(["delayed", "enter"]),
      effects,
      text: z.string(),
      scenarioId: z.string(),
      optionId: z.string().optional(),
      flag: z.string().optional(),
    }),
  ),
  capsized: z.boolean(),
  finished: z.boolean(),
  timeline: z.array(metrics).default([]),
});

const savedGameSchema = z.object({
  chapterId: z.string(),
  startedAt: z.string(),
  state: gameStateSchema,
});

const runSchema = z.object({
  id: z.string(),
  chapterId: z.string(),
  finishedAt: z.string(),
  state: gameStateSchema,
});

const profileSchema = z.object({
  name: z.string().max(40).optional(),
  /** Set once the intro video played to the end; the start page then hides it. */
  introSeen: z.boolean().optional(),
  /** Last chosen work environment on the start page. */
  environment: z.enum(["office", "shopfloor"]).optional(),
  current: savedGameSchema.optional(),
  runs: z.array(runSchema).default([]),
});

export type SavedGame = z.infer<typeof savedGameSchema>;
export type Run = z.infer<typeof runSchema>;
export type Profile = z.infer<typeof profileSchema>;

export const EMPTY_PROFILE: Profile = { runs: [] };

/** Parses stored JSON; anything invalid or from an old format gives an empty profile. */
export function parseProfile(raw: string | null): Profile {
  if (!raw) return EMPTY_PROFILE;
  try {
    const p = profileSchema.safeParse(JSON.parse(raw));
    return p.success ? p.data : EMPTY_PROFILE;
  } catch {
    return EMPTY_PROFILE;
  }
}

export function hasData(p: Profile): boolean {
  return Boolean(p.name || p.introSeen || p.current || p.runs.length);
}

/** A returning player: has played or finished the intro. The start page then shows "continue" instead of the video. */
export function hasProgress(p: Profile): boolean {
  return Boolean(p.introSeen || p.current || p.runs.length);
}

export function withIntroSeen(p: Profile): Profile {
  return { ...p, introSeen: true };
}

export function withName(p: Profile, name: string): Profile {
  const trimmed = name.trim().slice(0, 40);
  return { ...p, name: trimmed || undefined };
}

export function withCurrent(p: Profile, game: SavedGame | undefined): Profile {
  return { ...p, current: game };
}

/** Records a finished run (newest first, capped) and clears the game in progress. */
export function withFinishedRun(p: Profile, run: { chapterId: string; state: GameState }, now: Date = new Date()): Profile {
  const entry: Run = { id: `${now.getTime()}-${run.chapterId}`, chapterId: run.chapterId, finishedAt: now.toISOString(), state: run.state };
  return { ...p, current: undefined, runs: [entry, ...p.runs].slice(0, MAX_RUNS) };
}

export function withEnvironment(p: Profile, environment: Environment): Profile {
  return { ...p, environment };
}

// ---- Browser storage (every access guarded: private mode, blocked storage, previews) ----

export function loadProfile(): Profile {
  try {
    // Data saved by the earlier game version cannot be resumed; remove it.
    for (const k of OLD_KEYS) window.localStorage.removeItem(k);
    return parseProfile(window.localStorage.getItem(PROFILE_KEY));
  } catch {
    return EMPTY_PROFILE;
  }
}

export function saveProfile(p: Profile): void {
  try {
    if (hasData(p)) window.localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
    else window.localStorage.removeItem(PROFILE_KEY);
  } catch {
    // storage unavailable: the game still works, it just won't be remembered
  }
}

/** Removes everything this app stored in the browser (profile and language choice). */
export function deleteAllData(): void {
  try {
    window.localStorage.removeItem(PROFILE_KEY);
    for (const k of OLD_KEYS) window.localStorage.removeItem(k);
    window.localStorage.removeItem(LOCALE_KEY);
  } catch {
    // ignore
  }
}
