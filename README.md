# Boot & Wasser

> 水能载舟，亦能覆舟 — Water can carry the boat, but it can also capsize it.
> The team is the water. The leader is the boat.

A dilemma simulator for people moving into a leadership role. Players face realistic decisions from their first weeks as a leader and see how their team responds, including consequences that only show up weeks later. Built for the Škoda Auto × 42 Prague Hackathon (3–4 December 2026). The game system and all 25 scenarios come from [`docs/leadership_init_v2.md`](docs/leadership_init_v2.md) and [`docs/leadership_init_v2_shopfloor.md`](docs/leadership_init_v2_shopfloor.md), set at the fictional car maker Nordwerk Automotive. The original concept is in [`docs/KONZEPT.md`](docs/KONZEPT.md) (German).

## Why we built it

Stepping into leadership is one of the hardest career transitions, and most people do it without practice:

- In a CCL study of 295 first-time managers, "leading people and showing authority" was the most common challenge (59%), and 58% had received no training at all (Gentry, Logan & Tonidandel, 2014).
- New leaders tend to confuse leadership with control and underestimate how much they depend on people they have no formal authority over (Hill, 2007).
- Leading leaders requires different work values again, and few companies offer programmes for that second step (Charan, Drotter & Noel, 2011).
- Project leads without formal authority ("lateral leadership") get almost no dedicated training, even though large organisations such as the Volkswagen Group run project careers alongside management careers.

Existing tools mostly train a single conversation (AI role-play), give advice in the moment (coaching) or simulate business numbers (business simulations). What is missing is a safe place to practise **relationship decisions whose consequences unfold over weeks**, which is exactly where new leaders struggle: people systematically underestimate delays in dynamic systems (Sterman, 1989).

## What it does

1. **Pick where you are.** The start page asks "Where are you right now?". A switch chooses the work environment (office & hybrid, or production & shopfloor), and three cards choose the level, each with its core conflict:
   - *No formal authority*: project manager in the office, Teamsprecher on the line.
   - *First disciplinary role*: new team lead in the office, Meister on the line.
   - *Leading leaders*: senior manager, or production manager leading Meister.
2. **Play a chapter.** Each chapter has 5 to 9 scenarios with three or four options each. Every option costs something: no free lunch.
3. **Balance three metrics** that pull against each other, each 0–10 from 5: **Team** (trust, psychological safety, fairness in your team), **Standing** (credibility upward and sideways) and **Result** (delivery). What protects your people often costs you upstairs, and vice versa.
4. **Spend Energy.** Coaching, one-on-ones and careful diagnosis take time. Each option costs 0–3 Energy; a chapter has 2 per scenario. At 0 you are on autopilot and only the options that cost nothing remain.
5. **Meet your earlier decisions.** Some choices set a flag that changes a later scenario (Leo, Hannah, Radka, Eva and others come back), and some consequences arrive only at the start of the next scenario.
6. **Watch the boat.** The water level shows Team, the waves show falling Standing, the tilt shows Result against Team. If any metric reaches 0, the boat capsizes: leadership failure.
7. **Learn after each choice.** A short debrief explains the trade-off with research and sources. It does not declare one correct answer. At the end, a chapter debrief shows the full causal path.
8. **Try again.** No grade, no ranking. Players can replay a chapter, try another role and reopen past debriefs.

## What we built

- **25 scenarios in six chapters**: 16 office scenarios (project manager, team lead, senior manager) and 9 shopfloor scenarios (Teamsprecher, Meister, production manager). Scenarios 15 and 16 (the poster and the room; the brilliant problem) close every chapter.
- **A deterministic game engine** (`lib/engine.ts`): three metrics, Energy, flags with callbacks, delayed effects, capsizing; covered by unit tests, including the rule that every option costs something.
- **Boat-and-water visual** in SVG/CSS that reacts to the metrics, including a capsize animation (respects reduced-motion settings).
- **"Who's who" panel** with the people in each scenario; the ones involved in the current decision are highlighted.
- **Three languages**: English, Czech and German, switchable at any time, also mid-game.
- **Intro video** with subtitles in all three languages.
- **Progress saved on the device**: continue where you left off, see past runs, delete everything with one click.

## Design decisions

- **No grade, no ranking.** The simulator is a practice tool, not an assessment. Results are never used to evaluate, select or promote people; otherwise the system could count as high-risk AI under Annex III no. 4 of the EU AI Act.
- **No AI, no accounts, no tracking.** The app makes no requests to external services. Progress stays in the browser on the player's device. No emotion, voice or face analysis.
- **Works offline.** Everything, including the video, is bundled, so the demo runs reliably on a laptop without network.
- **Content separate from logic.** Scenario texts and numbers live in JSON files, so new scenarios and translations need no code changes (see [`docs/SCENARIOS_FOR_EDITING.md`](docs/SCENARIOS_FOR_EDITING.md)).
- **No Škoda logos or brand assets.**

## What could come next

- A full career mode that plays chapters 1 → 2 → 3 in a row, with flags carried across chapters (already designed in v2).
- More scenarios per role, plus topics such as performance conversations, leading upwards or a mentor joker.
- A small-group mode where three people decide together.
- Impact measurement, e.g. a situational judgement test before and after, and self-efficacy.
- Integration into Škoda Academy onboarding for new leaders, with company sign-in where results remain visible only to the player.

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

Engine tests cover the v2 content rules (every option costs something, deltas −3..+2, Energy budgets), Energy and autopilot, callbacks, delayed effects, capsizing and a full playthrough of every chapter. Further tests check translation completeness, the cast highlighting and the on-device storage format.

## Project layout

```
docs/leadership_init_v2*.md   game system and scenario catalogue (source of truth)
content/scenarios/sNN.json    the 25 scenarios: numbers + English text
content/scenarios/i18n/       Czech and German texts (texts only, keyed by id)
content/chapters.json         the six chapters and their scenario order
content/references.json       full citations for the research anchors
lib/engine.ts                 pure, deterministic game engine
lib/scenarios.ts              loads and validates content, applies translations
lib/scenarioData.ts           generated imports (run `node tools/gen-scenario-index.mjs` after adding files)
lib/profile.ts                on-device progress (localStorage, validated with zod)
lib/i18n/                     UI strings per language (en, de, cs)
public/video/                 intro video, subtitles, still image
components/                   start page, play screen, chapter debrief, boat, panels
```

## 90-second demo script (shows the three differentiators)

Route: **Production & shopfloor → Team coordinator (Teamsprecher)**, chapter Energy 8. It shows a delayed consequence card, a flag callback and options locked by Energy. `lib/v21.test.ts` plays exactly this route and checks all three.

| Time | Do | Say |
| --- | --- | --- |
| 0:00 | Start page: the proverb. Switch to **Production & shopfloor**, click **Team coordinator (Teamsprecher)**. | "Every new leader sits in this boat. Here: the most visible person on the line, without authority." |
| 0:15 | Scenario 1, the bypassed interlock. Choose **C — Talk to Petr, peer to peer, and leave it there** (Energy 2). | "The friendly peer answer. Team +2. Looks good today." Show the research debrief. |
| 0:30 | **Continue** → the consequence card **"Consequence (Safety audit)"** appears. | "Weeks later: the audit finds the bypass, and you knew. Standing −1. Consequences arrive late." |
| 0:45 | Scenario 2, the broken rotation. Choose **C — Private talk first, then a visible rotation board** (Energy 3). Energy is now 3 of 8. | "The fair option, and the expensive one." |
| 1:00 | Scenario 3, the messenger trap. Option **C** now costs **Energy 2 instead of 3** and shows "Because of an earlier decision: After the rotation board, the group gives your stopwatch a chance…". Choose **C**. | "Earlier decisions change later ones." |
| 1:15 | Scenario 4, the poster and the room. With Energy 1, **B** and **C** are **locked** ("Not enough energy"). Choose **A**, then **Chapter debrief**. | "You can't afford the good option everywhere. Then the chart: no grade, just the course." |

Alternative short route (capsizing): **Office → Project manager**, choose A, A, D. Team falls to 0 in scenario 3 while Result rises: leadership failure.

## Content status

- All numbers, Energy costs, delayed effects and flags were checked automatically against the v2 documents (84 options, no differences). Update v2.1 (`docs/claude_code_tasks_v2_1.md`) then added today/later texts for delayed effects, five callbacks within chapters (MAREK_*, SNITCH_LABEL, ROTATION_RESET), removed scenario 16 from the two chapters without formal authority, and added shopfloor versions of scenarios 12, 15 and 16.
- Small text changes for players: internal flag names and notes such as "the player meets Leo again" were turned into plain sentences, and the callback notes ("Because you once …") were written for the game. Scenarios 12 and 22 got one sentence of context from the v2 character lists (the cancelled hybrid variant; the extra Saturday shift).
- Not verified: shopfloor job titles at Škoda (Teamsprecher, Meister, *mistr*), and the references marked "verify" in the v2 documents.
- The Czech and German texts are translations without a native-speaker review. New Czech texts from v2.1 are listed in `docs/CS_NATIVE_CHECK.md`.
- Beyond the v2.1 file: scenario 13 also got a minimal shopfloor version (Leo as Meister, Ines as operator), and the shop versions of 12 C and 16 A say "operators" instead of "engineers", so no shop chapter mentions engineers, gate reviews or design work.
- Changing content: edit `content/scenarios/sNN.json` (numbers and English) and the matching files in `content/scenarios/i18n/`. `npm test` checks the v2 rules and that every translation is complete.

## Ethics constraints

Results are never used to assess, select or promote people. No emotion, voice or face analysis. No Škoda logos or brand assets.

## Branches and online versions
- `main`: stable, demo-ready version → https://tobicore8.github.io/Leadership_INIT/
- `dev`: work in progress → https://tobicore8.github.io/Leadership_INIT/dev/

Work happens on `dev`; merge `dev` into `main` (via pull request) when a version is ready. A push to either branch rebuilds both sites (`.github/workflows/pages.yml`). Both run entirely in the browser; the dev copy stores its data under separate keys (`dev-…`), so the two never share progress.

One-time setup: Settings → Pages → Source "GitHub Actions"; Settings → Environments → `github-pages` → allow `main` and `dev`. If the site still shows the README after switching the source, click "Unpublish site" once and run the workflow again.
