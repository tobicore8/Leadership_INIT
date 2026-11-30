// On-device profile: optional first name, the game in progress and finished runs.
// Stored only in this browser (localStorage). Never sent anywhere, never contains
// the job description. Pure helpers here; reading/writing storage is in loadProfile/saveProfile.
import { z } from "zod";
import type { GameState, Role } from "./types";

export const PROFILE_KEY = "bw-profile-v1";
export const MAX_RUNS = 20;

const values = z.object({ trust: z.number(), respect: z.number(), result: z.number(), roleValue: z.number() });
const effects = values.partial();
const delayedSpec = z.object({ dueWeek: z.number(), effects, echo: z.string() });

const gameStateSchema = z.object({
  week: z.number(),
  values,
  flags: z.array(z.string()),
  pending: z.array(
    z.object({ dueWeek: z.number(), effects, echo: z.string(), sourceWeek: z.number(), sourceOptionId: z.string() }),
  ),
  history: z.array(
    z.object({
      week: z.number(),
      stepTitle: z.string(),
      optionId: z.string(),
      label: z.string(),
      immediate: effects,
      delayed: delayedSpec.optional(),
    }),
  ),
  arrived: z.array(
    z.object({ dueWeek: z.number(), echo: z.string(), effects, sourceWeek: z.number(), sourceOptionId: z.string() }),
  ),
  capsized: z.boolean(),
});

const role = z.enum(["project_lead", "first_line", "senior"]);

const savedGameSchema = z.object({
  role,
  domain: z.string().max(80).optional(),
  startedAt: z.string(),
  state: gameStateSchema,
});

const runSchema = z.object({
  id: z.string(),
  role,
  domain: z.string().max(80).optional(),
  finishedAt: z.string(),
  state: gameStateSchema,
});

const profileSchema = z.object({
  name: z.string().max(40).optional(),
  /** Set once the intro video played to the end; the start page then hides it. */
  introSeen: z.boolean().optional(),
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
export function withFinishedRun(
  p: Profile,
  run: { role: Role; domain?: string; state: GameState },
  now: Date = new Date(),
): Profile {
  const entry: Run = { id: `${now.getTime()}-${run.role}`, role: run.role, domain: run.domain, finishedAt: now.toISOString(), state: run.state };
  return { ...p, current: undefined, runs: [entry, ...p.runs].slice(0, MAX_RUNS) };
}

// ---- Browser storage (every access guarded: private mode, blocked storage, previews) ----

export function loadProfile(): Profile {
  try {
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
    window.localStorage.removeItem("bw-locale");
  } catch {
    // ignore
  }
}
