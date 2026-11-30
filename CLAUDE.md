# CLAUDE.md

Hackathon MVP "Boot & Wasser": a role-adaptive leadership dilemma simulator. Demo must run reliably on a laptop, also offline.

## Source of truth
- `docs/leadership_init_v2.md` and `docs/leadership_init_v2_shopfloor.md` define the game system, scenarios and numbers. They replace `docs/KONZEPT.md` (kept as background). `docs/claude_code_tasks_v2_1.md` overrides them where they differ. Do not invent new mechanics or scenarios. If something is missing or contradictory, ask the user.
- Numbers, Energy, delays and flags in `content/scenarios/sNN.json` must match the v2 documents exactly.

## Stack (keep it boring)
- Next.js App Router, TypeScript strict, Tailwind v4, zod, Vitest.
- Ask before adding dependencies beyond: next, react, react-dom, typescript, tailwindcss, @tailwindcss/postcss, zod, vitest, @types/*.
- No database, auth, analytics, tracking or AI/LLM calls. The app must not send requests to external services (the start page promises "Nothing is sent anywhere"). State lives in the browser: the game in progress, finished runs, an optional name and the `introSeen` flag are kept in `localStorage` only (`lib/profile.ts`, validated with zod, "Delete my data" in the start page footer). No `next/font/google` (breaks offline builds).

## Architecture rules
- `lib/engine.ts` stays pure and deterministic: no React, no network, no randomness. Metrics Team, Standing, Result 0–10, start 5; capsize when any reaches 0. Energy per chapter = 2 × scenarios; unaffordable options are disabled, and if none is affordable the cheapest stay available. Delayed effects arrive at the start of the next scenario (or at chapter end). Callbacks: `enter`, `add`, `set`, `addDelayed`, `energy` (replaces the cost). Options with a delayed effect have a today text (`outcome`) and a later text (`delayed.outcome`, shown only on the consequence card). Scenarios can have environment variants (`variants.shopfloor`): texts only, numbers identical.
- Every option must lower at least one metric (immediate or delayed); deltas −3..+2. Tests enforce this.
- There is no job-description intake (removed on purpose): players pick environment (office/shopfloor) and level on the start page; one click starts that chapter (`content/chapters.json`).
- All UI strings live in `lib/i18n/<locale>.ts` (en, de, cs; same `Strings` type). Scenario texts for de/cs live in `content/scenarios/i18n/<locale>/sNN.json` (texts only, keyed by id); numbers exist only in the base JSON. New Czech strings get listed in `docs/CS_NATIVE_CHECK.md` (TS: `// TODO: native check`). After adding scenario files run `node tools/gen-scenario-index.mjs`.

## Constraints
- UI in English, Czech and German. Setting is fictional (Nordwerk Automotive, Kestrel). No individual scoring or grade. No emotion, voice or face analysis. No Škoda logos or brand assets.
- Accessible basics: real buttons, keyboard navigable, sufficient contrast, respect `prefers-reduced-motion`.

## Workflow
- Run `npm test` and `npm run typecheck` after changes; run the app (`npm run dev` or `npm run build && npm start`) before claiming something works.
- Small commits with clear messages.
