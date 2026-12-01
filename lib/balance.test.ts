// Balance report: plays every chapter with the real engine (energy, callbacks, delayed effects).
// Skipped by default. Run with:  BALANCE=1 npx vitest run lib/balance.test.ts
import { describe, it } from "vitest";
import { advance, availableOptions, choose, isOver, resolveOption, startChapter } from "./engine";
import { CHAPTERS, getChapter } from "./scenarios";
import type { Chapter, GameState, Metrics, Option } from "./types";
import { METRIC_KEYS } from "./types";

/** Above this many paths we sample instead of enumerating. */
const MAX_ENUMERATED_PATHS = 200_000;
const SAMPLES = 10_000;

export interface BalanceReport {
  chapterId: string;
  method: "enumerated" | "sampled";
  /** Distinct complete choice paths (a path ends early when the boat capsizes). */
  paths: number;
  afloatPaths: number;
  /** Share of distinct paths that capsize. */
  capsizePathShare: number;
  /** Chance of capsizing when every choice is picked uniformly at random from the available options. */
  capsizeRandomPlay: number;
  /** Where capsizing happens: scenario id (or "end" for delayed effects at chapter end) → share of capsized paths. */
  capsizeAt: Record<string, number>;
  strategies: Record<StrategyName, StrategyResult>;
}

export type StrategyName = "cheapest" | "mostExpensive" | "bestTotal" | "optionB";
export interface StrategyResult {
  path: string;
  metrics: Metrics;
  capsized: boolean;
  capsizedAt?: string;
}

/** Plays one decision and moves on; returns the new state and, if it capsized, where. */
function step(state: GameState, chapter: Chapter, optionId: string): { state: GameState; capsizedAt?: string } {
  const sc = chapter.scenarios[state.index]!;
  let s = choose(state, chapter, optionId);
  if (s.capsized) return { state: s, capsizedAt: sc.id };
  s = advance(s, chapter).state;
  if (s.capsized) return { state: s, capsizedAt: s.finished ? "end" : chapter.scenarios[s.index]!.id };
  return { state: s };
}

/** Sum of the option's immediate and delayed effects after callbacks. */
function totalEffect(state: GameState, chapter: Chapter, o: Option): number {
  const r = resolveOption(state, chapter.scenarios[state.index]!, o.id);
  const sum = (e: Partial<Metrics>) => METRIC_KEYS.reduce((acc, k) => acc + (e[k] ?? 0), 0);
  return sum(r.effects) + r.delayed.reduce((acc, d) => acc + sum(d.effects), 0);
}

const cost = (state: GameState, chapter: Chapter, o: Option) => resolveOption(state, chapter.scenarios[state.index]!, o.id).energy;

/** Tie-breaks: cheapest/most expensive prefer the better total effect; best total prefers the cheaper option. Then option order. */
const STRATEGIES: Record<StrategyName, (state: GameState, chapter: Chapter, options: Option[]) => Option> = {
  cheapest: (s, c, os) => pick(os, (o) => [-cost(s, c, o), totalEffect(s, c, o)]),
  mostExpensive: (s, c, os) => pick(os, (o) => [cost(s, c, o), totalEffect(s, c, o)]),
  bestTotal: (s, c, os) => pick(os, (o) => [totalEffect(s, c, o), -cost(s, c, o)]),
  /** The option the research usually favours (the design target for the hard-parts chapters); cheapest if B is not affordable. */
  optionB: (s, c, os) => os.find((o) => o.id === "B") ?? pick(os, (o) => [-cost(s, c, o), totalEffect(s, c, o)]),
};

function pick(options: Option[], score: (o: Option) => number[]): Option {
  let best = options[0]!;
  for (const o of options.slice(1)) {
    const a = score(o);
    const b = score(best);
    const i = a.findIndex((v, j) => v !== b[j]);
    if (i >= 0 && a[i]! > b[i]!) best = o;
  }
  return best;
}

export function playStrategy(chapter: Chapter, name: StrategyName): StrategyResult {
  let state = startChapter(chapter).state;
  const path: string[] = [];
  let capsizedAt: string | undefined = state.capsized ? chapter.scenarios[0]!.id : undefined;
  while (!isOver(state)) {
    const sc = chapter.scenarios[state.index]!;
    const o = STRATEGIES[name](state, chapter, availableOptions(state, sc));
    path.push(`${sc.id}${o.id}`);
    const r = step(state, chapter, o.id);
    state = r.state;
    capsizedAt = r.capsizedAt;
  }
  return { path: path.join(" "), metrics: state.metrics, capsized: state.capsized, ...(capsizedAt && { capsizedAt }) };
}

function countPaths(chapter: Chapter): number {
  return chapter.scenarios.reduce((n, sc) => n * sc.options.length, 1);
}

/** Small deterministic PRNG so sampled reports are repeatable (the engine itself stays random-free). */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function analyseChapter(chapter: Chapter): BalanceReport {
  let paths = 0;
  let afloat = 0;
  let pCapsize = 0;
  const at: Record<string, number> = {};
  const record = (capsizedAt: string | undefined, weight: number) => {
    paths++;
    if (capsizedAt) {
      pCapsize += weight;
      at[capsizedAt] = (at[capsizedAt] ?? 0) + 1;
    } else afloat++;
  };

  const start = startChapter(chapter).state;
  const enumerate = countPaths(chapter) <= MAX_ENUMERATED_PATHS;
  if (enumerate) {
    const walk = (state: GameState, weight: number) => {
      const options = availableOptions(state, chapter.scenarios[state.index]!);
      for (const o of options) {
        const r = step(state, chapter, o.id);
        const w = weight / options.length;
        if (isOver(r.state)) record(r.capsizedAt, w);
        else walk(r.state, w);
      }
    };
    if (start.capsized) record(chapter.scenarios[0]!.id, 1);
    else walk(start, 1);
  } else {
    const rnd = mulberry32(42);
    for (let i = 0; i < SAMPLES; i++) {
      let state = start;
      let capsizedAt: string | undefined;
      while (!isOver(state)) {
        const options = availableOptions(state, chapter.scenarios[state.index]!);
        const r = step(state, chapter, options[Math.floor(rnd() * options.length)]!.id);
        state = r.state;
        capsizedAt = r.capsizedAt;
      }
      record(capsizedAt, 1 / SAMPLES);
    }
  }

  const capsized = paths - afloat;
  return {
    chapterId: chapter.id,
    method: enumerate ? "enumerated" : "sampled",
    paths,
    afloatPaths: afloat,
    capsizePathShare: capsized / paths,
    capsizeRandomPlay: pCapsize,
    capsizeAt: Object.fromEntries(Object.entries(at).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v / capsized])),
    strategies: {
      cheapest: playStrategy(chapter, "cheapest"),
      mostExpensive: playStrategy(chapter, "mostExpensive"),
      bestTotal: playStrategy(chapter, "bestTotal"),
      optionB: playStrategy(chapter, "optionB"),
    },
  };
}

const pct = (x: number) => `${(x * 100).toFixed(1)}%`;
const fmtMetrics = (m: Metrics) => `T${m.team} S${m.standing} R${m.result}`;

export function formatReport(r: BalanceReport): string {
  const top = Object.entries(r.capsizeAt)
    .slice(0, 3)
    .map(([id, share]) => `${id} ${pct(share)}`)
    .join(", ");
  const strat = (Object.entries(r.strategies) as [StrategyName, StrategyResult][])
    .map(([n, s]) => `  ${n.padEnd(13)} ${fmtMetrics(s.metrics).padEnd(11)} ${s.capsized ? `CAPSIZED at ${s.capsizedAt}` : "afloat"}  [${s.path}]`)
    .join("\n");
  return [
    `${r.chapterId} (${r.method}, ${r.paths} paths)`,
    `  capsize: ${pct(r.capsizePathShare)} of paths, ${pct(r.capsizeRandomPlay)} under random play; afloat paths: ${r.afloatPaths}`,
    `  capsizes most at: ${top || "-"}`,
    strat,
  ].join("\n");
}

describe.skipIf(!process.env.BALANCE)("balance report", () => {
  it("all chapters", () => {
    const out = CHAPTERS.map((def) => formatReport(analyseChapter(getChapter(def.id, "en"))));
    console.log(`\n${out.join("\n\n")}\n`);
  });
});
