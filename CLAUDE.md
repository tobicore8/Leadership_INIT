# CLAUDE.md

Hackathon MVP "Boot & Wasser": a role-adaptive leadership dilemma simulator. Demo must run reliably on a laptop, also offline.

## Source of truth
- `docs/KONZEPT.md` (German) defines rules, scenarios and numbers. Do not invent new mechanics or scenarios. If something is missing or contradictory, ask the user.
- Scenario numbers in `content/scenarios/*.json` must match KONZEPT.md §5 exactly. Echo lines and counter-perspectives are drafts (`echoesDraft`, `counterPerspectiveDraft`) pending user review.

## Stack (keep it boring)
- Next.js App Router, TypeScript strict, Tailwind v4, zod, Vitest.
- Ask before adding dependencies beyond: next, react, react-dom, typescript, tailwindcss, @tailwindcss/postcss, zod, vitest, @types/*.
- No database, auth, analytics, tracking or AI/LLM calls. The app must not send requests to external services (the start page promises "Nothing is sent anywhere"). State lives in the browser: the game in progress, finished runs, an optional name and the `introSeen` flag are kept in `localStorage` only (`lib/profile.ts`, validated with zod, "Delete my data" in the start page footer). No `next/font/google` (breaks offline builds).

## Architecture rules
- `lib/engine.ts` stays pure and deterministic: no React, no network, no randomness. Values 0–10, start 5. Capsize when trust ≤ 2 or respect ≤ 2 (checked after immediate and delayed effects).
- There is no job-description intake (removed on purpose): players pick their role on the start page, and one click starts that role's scenario.
- All UI strings live in `lib/i18n/<locale>.ts` (en, de, cs; same `Strings` type). Scenario texts for de/cs live in `content/scenarios/i18n/<locale>/<role>.json` (texts only, keyed by id); numbers exist only in the base JSON.

## Constraints
- UI in English, Czech and German. No individual scoring or grade. No emotion, voice or face analysis. No Škoda logos or brand assets.
- Accessible basics: real buttons, keyboard navigable, sufficient contrast, respect `prefers-reduced-motion`.

## Workflow
- Run `npm test` and `npm run typecheck` after changes; run the app (`npm run dev` or `npm run build && npm start`) before claiming something works.
- Small commits with clear messages.
