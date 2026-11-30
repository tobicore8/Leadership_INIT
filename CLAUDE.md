# CLAUDE.md

Hackathon MVP "Boot & Wasser": a role-adaptive leadership dilemma simulator. Demo must run reliably on a laptop, also offline.

## Source of truth
- `docs/KONZEPT.md` (German) defines rules, scenarios and numbers. Do not invent new mechanics or scenarios. If something is missing or contradictory, ask the user.
- Scenario numbers in `content/scenarios/*.json` must match KONZEPT.md §5 exactly. Echo lines and counter-perspectives are drafts (`echoesDraft`, `counterPerspectiveDraft`) pending user review.

## Stack (keep it boring)
- Next.js App Router, TypeScript strict, Tailwind v4, zod, @anthropic-ai/sdk, Vitest. Gemini is called with plain fetch (no SDK).
- Ask before adding dependencies beyond: next, react, react-dom, typescript, tailwindcss, @tailwindcss/postcss, zod, vitest, @anthropic-ai/sdk, @types/*.
- No database, auth, analytics or tracking. State lives in the browser; an optional name, the game in progress and finished runs are kept in `localStorage` only (`lib/profile.ts`, validated with zod, "Delete my data" on the start page). Never store the job description. No `next/font/google` (breaks offline builds).

## Architecture rules
- `lib/engine.ts` stays pure and deterministic: no React, no network, no randomness. Values 0–10, start 5. Capsize when trust ≤ 2 or respect ≤ 2 (checked after immediate and delayed effects).
- The AI (`app/api/intake/route.ts`, `lib/intakeAi.ts`; Gemini if `GEMINI_API_KEY`, else Claude if `ANTHROPIC_API_KEY`) only classifies the job description and extracts context. It never computes consequences. Any failure falls back to `classifyByKeywords` in `lib/intake.ts`. API keys stay server-side.
- All UI strings live in `lib/i18n/<locale>.ts` (en, de, cs; same `Strings` type). Scenario texts for de/cs live in `content/scenarios/i18n/<locale>/<role>.json` (texts only, keyed by id); numbers exist only in the base JSON.
- Never store or log job descriptions.

## Constraints
- UI in English, Czech and German. No individual scoring or grade. No emotion, voice or face analysis. No Škoda logos or brand assets.
- Accessible basics: real buttons, keyboard navigable, sufficient contrast, respect `prefers-reduced-motion`.

## Workflow
- Run `npm test` and `npm run typecheck` after changes; run the app (`npm run dev` or `npm run build && npm start`) before claiming something works.
- Small commits with clear messages.
