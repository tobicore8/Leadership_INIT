# Boot & Wasser (working title)

> 水能载舟，亦能覆舟 — Water can carry the boat, but it can also capsize it.
> The team is the water. The leader is the boat.

A role-adaptive dilemma simulator for people moving into a leadership role: project leads without formal authority, new first-line team leads, and senior managers who lead leaders. Built for the Škoda Auto × 42 Prague Hackathon (3–4 Dec 2026). The game design, scenarios and numbers come from [`docs/KONZEPT.md`](docs/KONZEPT.md) (German).

No database, no accounts, no tracking. There is no score or grade. Job descriptions are not stored.

## Setup

Requires Node.js 20+ (tested with Node 22).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000.

### Environment variables (optional)

Copy `.env.example` to `.env.local` and set **one** key:

| Variable | Default | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | – | AI classification of the job description via Google Gemini. Server-side only. Used first if set. |
| `GEMINI_MODEL` | `gemini-flash-latest` | Gemini model. Set an exact id (see the model list in Google AI Studio) if the alias does not work for your key. |
| `ANTHROPIC_API_KEY` | – | AI classification via Claude instead. |
| `ANTHROPIC_MODEL` | `claude-haiku-5-5` | Claude model. |

Without a key, the app uses the offline keyword classifier. The role can always be chosen manually. After setting a key, restart the server and analyze a sample: the result should say "Classified by AI". If it says "keyword matching", the server log shows why (HTTP status only, never the job text).

**Privacy:** on Google's free Gemini tier, inputs may be used by Google to improve its products. For the demo, use the sample job descriptions or a paid-tier key; do not paste real employees' job descriptions.

## Languages

The UI and all scenario texts are available in English, Czech and German (switch top right; default follows the browser language, the choice is remembered in that browser). Scenario numbers exist only once in `content/scenarios/*.json`; translations in `content/scenarios/i18n/<locale>/` contain texts only, so they cannot change the game logic. Tests check that every translation is complete. The Czech texts were translated without a native-speaker review.

## Saved progress (this device only)

There are no accounts. An optional first name, the game in progress and the last 20 finished runs are saved in the browser's `localStorage` on this device only — never sent anywhere, and the job description is never saved. Returning players see "Welcome back", can continue where they left off and reopen past debriefs. "Delete my data" on the start page removes everything. For a shared demo laptop, delete the data before handing it over.

## Intro video (optional)

Put the video at `public/video/intro.mp4` and, if you have subtitles, `public/video/intro.en.vtt`, `intro.cs.vtt`, `intro.de.vtt`. Then run `npm run build` again. The start page shows the video (no autoplay; subtitles in the current language). Without the file, it shows an "Intro video coming soon" placeholder. Keep the file small (≤ 60 s, a few MB); it is served from the laptop, so it works offline.

## Running offline (demo laptop)

Everything except the AI intake works without network: scenarios, samples and fonts are bundled.

1. While online: `npm install` and `npm run build`.
2. Offline: `npm start` (production server on port 3000).
3. The intake shows "Classified by keyword matching (offline)" — that is expected. If an API key is set but the network is down, the server falls back to keywords after at most ~8 s; the browser also falls back if the API cannot be reached.

## Tests

```bash
npm test
```

```bash
npm run typecheck
```

Engine tests cover immediate effects, delayed effects arriving in the right week, flag variants, the capsize rule and clamping. Intake tests check the keyword classifier against the three samples.

## Project layout

```
content/scenarios/*.json   three scenarios (KONZEPT.md §5), numbers unchanged
content/samples/<locale>/  sample job descriptions, one per role and language
content/scenarios/i18n/    Czech and German scenario texts (texts only)
lib/engine.ts              pure, deterministic game engine
lib/intake.ts              intake schema (zod) + keyword classifier
lib/scenarios.ts           loads and validates scenario JSON
lib/fill.ts                {domain} placeholder filling
lib/i18n/                  UI strings per language (en, de, cs)
app/api/intake/route.ts    AI intake (Gemini or Claude) with zod validation and fallback
lib/intakeAi.ts            AI prompt, Gemini REST call, output normalisation
components/                screens, boat visual, value panel
```

## 90-second demo script (project lead path)

| Time | Do | Say |
| --- | --- | --- |
| 0:00 | Start page: congratulations, why the first weeks are hard, what the simulator does. Click **Start**. | "Every new leader sits in this boat. The team is the water." |
| 0:10 | Click **Try an example: Project lead**, then **Analyze**. | "Paste a job description. The role is detected — project lead, no formal authority — with reasons. You can override it." |
| 0:25 | **Play this scenario.** Week 1: *Hana blocks the first VR review.* Choose **A — Escalate to the sponsor**. | "The obvious move. Result +2, respect +1. Looks great." |
| 0:40 | **Continue** → week 3 echo appears. | "Two weeks later: what you didn't see. Influence −3, trust −1. Hana's team now has 'headset problems'." |
| 0:55 | Week 3: choose **C — Ask the sponsor to mandate VR for all reviews**. | "Double down. Result goes to 9 out of 10." |
| 1:05 | **Continue** → week 6 echo: trust falls to 2, the boat capsizes. | "A high result does not save the boat. That is the core message." |
| 1:15 | **See debrief.** Scroll the causal path, research, counter-perspective, question. | "No grade. Your path, including the hidden effects, what research says, and one question for your own job." |
| 1:30 | **Replay** or **Try another role**. | "Try it again — practice with permitted mistakes." |

A non-capsizing path for comparison: week 1 **B** (ask Hana what she loses), week 3 **A** (budget question to Lukas together), week 6 **B** (present together).

## Content status

- Scenario numbers are copied exactly from KONZEPT.md §5.
- **Drafts awaiting review:** the echo lines ("What you didn't see: …") and the counter-perspective texts were written for the MVP because the concept does not specify them. They are marked `echoesDraft` / `counterPerspectiveDraft` in the scenario JSON, and the debrief shows "Draft text — under review".

## Ethics constraints

Results are never used to assess, select or promote people. No emotion, voice or face analysis. No Škoda logos or brand assets.
