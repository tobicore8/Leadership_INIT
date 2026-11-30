# Boot & Wasser (working title)

> 水能载舟，亦能覆舟 — Water can carry the boat, but it can also capsize it.
> The team is the water. The leader is the boat.

A role-adaptive dilemma simulator for people moving into a leadership role: project leads without formal authority, new first-line team leads, and senior managers who lead leaders. Built for the Škoda Auto × 42 Prague Hackathon (3–4 Dec 2026). The game design, scenarios and numbers come from [`docs/KONZEPT.md`](docs/KONZEPT.md) (German).

No database, no accounts, no tracking, no AI calls. The app makes no requests to external services. There is no score or grade.

## Setup

Requires Node.js 20+ (tested with Node 22).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000.

No environment variables or API keys are needed.

## Languages

The UI and all scenario texts are available in English, Czech and German (switch top right; default follows the browser language, the choice is remembered in that browser). Scenario numbers exist only once in `content/scenarios/*.json`; translations in `content/scenarios/i18n/<locale>/` contain texts only, so they cannot change the game logic. Tests check that every translation is complete. The Czech texts were translated without a native-speaker review.

## Saved progress (this device only)

There are no accounts. The game in progress, the last 20 finished runs and whether the intro video was watched to the end are saved in the browser's `localStorage` on this device only — never sent anywhere. Returning players see "Continue where you left off" instead of the video (the video stays available via "Watch the intro again"), can start a new round via the role cards and reopen past debriefs. "Delete my data" in the start page footer removes everything. **For a shared demo laptop, delete the data before the demo** so the start page shows the video again.

## Intro video

`public/video/intro.mp4` with subtitles `intro.en.vtt`, `intro.cs.vtt`, `intro.de.vtt` and the still image `intro-poster.jpg`. The start page shows the still image with a play button (no autoplay); subtitles follow the selected language. To replace the video, swap the files and run `npm run build` again. Without `intro.mp4` the video section is left out.

## Running offline (demo laptop)

Everything runs without network: scenarios, video and fonts are bundled.

1. While online: `npm install` and `npm run build`.
2. Offline: `npm start` (production server on port 3000).
3. Optional: `npx next telemetry disable` once, so the Next.js build tool does not try to send its anonymous build statistics (this is tooling, not the app).

## Tests

```bash
npm test
```

```bash
npm run typecheck
```

Engine tests cover immediate effects, delayed effects arriving in the right week, flag variants, the capsize rule and clamping. Further tests check translation completeness, the cast highlighting and the on-device storage format.

## Project layout

```
content/scenarios/*.json   three scenarios (KONZEPT.md §5), numbers unchanged
content/scenarios/i18n/    Czech and German scenario texts (texts only)
lib/engine.ts              pure, deterministic game engine
lib/profile.ts             on-device progress (localStorage, validated with zod)
lib/scenarios.ts           loads and validates scenario JSON
lib/fill.ts                {domain} placeholder filling
lib/i18n/                  UI strings per language (en, de, cs)
public/video/              intro video, subtitles, still image
components/                start page, play and debrief screens, boat visual, panels
```

## 90-second demo script (project lead path)

| Time | Do | Say |
| --- | --- | --- |
| 0:00 | Start page: the proverb. (Play the intro video before the demo, or skip it.) | "Every new leader sits in this boat. The team is the water." |
| 0:15 | Under "Where are you right now?" click **Project lead without formal authority**. | "Three roles, three core conflicts. Here: get things done without being able to tell anyone what to do." |
| 0:25 | Week 1: *Hana blocks the first VR review.* Choose **A — Escalate to the sponsor**. | "The obvious move. Result +2, respect +1. Looks great." |
| 0:40 | **Continue** → week 3 echo appears. | "Two weeks later: what you didn't see. Influence −3, trust −1. Hana's team now has 'headset problems'." |
| 0:55 | Week 3: choose **C — Ask the sponsor to mandate VR for all reviews**. | "Double down. Result goes to 9 out of 10." |
| 1:05 | **Continue** → week 6 echo: trust falls to 2, the boat capsizes. | "A high result does not save the boat. That is the core message." |
| 1:15 | **See debrief.** Scroll the causal path, research, counter-perspective, question. | "No grade. Your path, including the hidden effects, what research says, and one question for your own job." |
| 1:30 | **Replay** or **Try another role** (back to the role cards). | "Try it again — practice with permitted mistakes." |

A non-capsizing path for comparison: week 1 **B** (ask Hana what she loses), week 3 **A** (budget question to Lukas together), week 6 **B** (present together).

## Content status

- Scenario numbers are copied exactly from KONZEPT.md §5.
- **Drafts awaiting review:** the echo lines ("What you didn't see: …") and the counter-perspective texts were written for the MVP because the concept does not specify them. They are marked `echoesDraft` / `counterPerspectiveDraft` in the scenario JSON, and the debrief shows "Draft text — under review".

## Ethics constraints

Results are never used to assess, select or promote people. No emotion, voice or face analysis. No Škoda logos or brand assets.
