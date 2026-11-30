# Boot & Wasser

> 水能载舟，亦能覆舟 — Water can carry the boat, but it can also capsize it.
> The team is the water. The leader is the boat.

A dilemma simulator for people moving into a leadership role. Players face realistic decisions from their first weeks as a leader and see how their team responds, including consequences that only show up weeks later. Built for the Škoda Auto × 42 Prague Hackathon (3–4 December 2026). The game design is based on [`docs/KONZEPT.md`](docs/KONZEPT.md) (German).

## Why we built it

Stepping into leadership is one of the hardest career transitions, and most people do it without practice:

- In a CCL study of 295 first-time managers, "leading people and showing authority" was the most common challenge (59%), and 58% had received no training at all (Gentry, Logan & Tonidandel, 2014).
- New leaders tend to confuse leadership with control and underestimate how much they depend on people they have no formal authority over (Hill, 2007).
- Leading leaders requires different work values again, and few companies offer programmes for that second step (Charan, Drotter & Noel, 2011).
- Project leads without formal authority ("lateral leadership") get almost no dedicated training, even though large organisations such as the Volkswagen Group run project careers alongside management careers.

Existing tools mostly train a single conversation (AI role-play), give advice in the moment (coaching) or simulate business numbers (business simulations). What is missing is a safe place to practise **relationship decisions whose consequences unfold over weeks**, which is exactly where new leaders struggle: people systematically underestimate delays in dynamic systems (Sterman, 1989).

## What it does

1. **Pick where you are.** The start page asks "Where are you right now?" with three roles, each with its core conflict:
   - *Project lead without formal authority*: get things done without being able to tell anyone what to do.
   - *New team lead*: yesterday one of the team, today its leader, and old friendships get in the way.
   - *Leader of leaders*: your impact runs through other leaders, and it is tempting to compete with your own team.
2. **Decide.** Each scenario has three decisions (week 1, 3 and 6) with three or four options. None of them is clearly right.
3. **See the effects.** Four values change: **Trust**, **Respect**, **Result** and a role-specific value (**Influence**, **Fairness** or **Pipeline**). Some effects are immediate; others stay hidden and surface weeks later as "What you didn't see".
4. **Watch the boat.** The water level shows trust, the waves show falling respect, and the tilt shows the gap between result and trust. If trust or respect falls to 2 or below, the boat capsizes. A high result does not save it: that is the core message.
5. **Reflect.** A debrief shows the full causal chain of your choices (including the hidden effects), what research says, a counter-perspective, a question for your own job and the Volkswagen Group Essential that was at stake.
6. **Try again.** There is no grade and no single right answer. Practice with permitted mistakes works better than theory (error management training, Keith & Frese, 2008), so players can replay, try another path and reopen past debriefs.

## What we built

- **Three scenarios**, one per role: *The VR Review* (project lead), *Lunch with Marek* (new team lead), *The Shadow Draft* (leader of leaders). Each has delayed consequences and situation texts that change based on earlier choices.
- **A deterministic game engine** (`lib/engine.ts`): same choices, same outcome; covered by unit tests.
- **Boat-and-water visual** in SVG/CSS that reacts to the four values, including a capsize animation (respects reduced-motion settings).
- **"Who's who" panel** with the people in each scenario; the ones involved in the current decision are highlighted.
- **Three languages**: English, Czech and German, switchable at any time.
- **Intro video** with subtitles in all three languages.
- **Progress saved on the device**: continue where you left off, see past runs, delete everything with one click.

## Design decisions

- **No grade, no ranking.** The simulator is a practice tool, not an assessment. Results are never used to evaluate, select or promote people; otherwise the system could count as high-risk AI under Annex III no. 4 of the EU AI Act.
- **No AI, no accounts, no tracking.** The app makes no requests to external services. Progress stays in the browser on the player's device. No emotion, voice or face analysis.
- **Works offline.** Everything, including the video, is bundled, so the demo runs reliably on a laptop without network.
- **Content separate from logic.** Scenario texts and numbers live in JSON files, so new scenarios and translations need no code changes (see [`docs/SCENARIOS_FOR_EDITING.md`](docs/SCENARIOS_FOR_EDITING.md)).
- **No Škoda logos or brand assets.**

## What could come next

- A scenario library per role covering 10–12 weeks, plus topics such as performance conversations, leading upwards or a mentor joker.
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
