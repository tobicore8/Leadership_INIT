# Boot & Wasser — Update v2.1: Instructions for Claude Code

This file describes five changes to the existing app. Content source files: `leadership_init_v2.md` (scenarios 1–16) and `leadership_init_v2_shopfloor.md` (scenarios 17–25). This file overrides those two wherever they differ.

**General rules**
- Inspect the existing scenario JSON schema (e.g. `s17.json`), `engine.ts`, `chapters.json`, `PlayScreen.tsx` and `ChapterSummary.tsx` first. Adapt the field names below to the existing conventions.
- Do **not** change any metric deltas or Energy costs unless this file says so explicitly.
- The app supports EN / CS / DE. All new text below is in English. Add CS and DE translations in the same style as the existing ones, and mark new CS strings for review by a native speaker (e.g. a `// TODO: native check` comment or the project's existing equivalent).
- All existing tests must still pass. New tests are listed at the end.

---

## Task 1 — Split outcomes into "today" and "later" (highest priority)

### Problem
For options with delayed effects, the outcome text shown right after the choice already tells what happens later. The delayed consequence card then only shows numbers. This spoils the core mechanic.

### Schema change
For every option that has a delayed effect:
- `outcome` → becomes **`outcomeToday`**: only what the player sees that day.
- New field **`outcomeLater`**: shown only on the consequence card when the delayed effect is applied.
- New field **`laterLabel`**: short time label for the card header (e.g. "Next week").

Options without delayed effects keep their single `outcome` field. If the schema needs one shape for all options, treat `outcome` as `outcomeToday` and leave `outcomeLater` empty.

### UI change
- After the decision, show `outcomeToday` only.
- On the consequence card at the start of the next scenario (or at chapter end if it was the last scenario), show: `laterLabel` + scenario title + `outcomeLater` + the stat chips of the delayed effect.

### Content

| Scenario / Option | laterLabel | outcomeToday | outcomeLater |
|---|---|---|---|
| **S10 A** | Month-end | Your boss likes the quick win. The team grumbles about learning a new tool, but the dashboard is live by Wednesday. | Month-end. Controlling's cost report comes out empty. The old spreadsheet fed it, and nobody told you. Controlling escalates to your boss. |
| **S10 B** | Day 45 | You ask questions instead of changing anything. Your boss asks what you are actually doing all day. | Day 45. You found out the spreadsheet feeds Controlling's cost report. You launch the upgrade together with the team, and nothing breaks. |
| **S16 A** | Three months later | You tell the team that Viktor's output matters too much to risk. He carries on as before. Nobody argues. | Three months later. Two engineers have resigned. Recruiting and onboarding their replacements costs more than Viktor's extra output brought in. |
| **S17 A** | Next week | The section catches up on takt. Nobody says a word. | Next week. Two younger operators have copied Petr's wedge. One of them bruises a hand. The investigation finds the bypass was common knowledge, and that the Teamsprecher knew. |
| **S17 C** | Safety audit | Petr grumbles and pulls out the wedge. The section finishes the shift slightly behind takt. | Safety audit. The press log shows a bypass on a day you were on shift. Asked directly, you admit you knew and didn't report it. |
| **S18 A** | A month later | You tell the two operators that seniority counts. They walk off without a word. | A month later. The rotation has quietly collapsed. Two skilled operators have asked to move to another line. |
| **S19 B** | Next week | You tell the group that logistics approved the layout. When you join them at break, the conversation stops. | Next week. The line runs slower around station 4. Nobody admits to anything. |
| **S19 C** | Day 3 | You hand out a stopwatch instead of an answer. The group is visibly unimpressed. Radka reads your proposal and says she will talk to logistics. | Day 3. The rack has been moved. At break someone says: "Okay, the stopwatch thing worked." |
| **S20 A** | Three days later | The line restarts. You recover four cars before the end of the shift. Filip doesn't look at you. | Three days later. Final inspection finds a batch of trim defects. Nobody on the line pulled the andon. |
| **S20 C** | Night shift | You push the part into place yourself and restart. Nobody else needs to know. | Night shift. The same misalignment, every few cars. The fixture was drifting all along. |
| **S21 A** | Two weeks later | Five minutes with absorbent and a broom. The board still says 187 days. | Two weeks later. The hydraulic line in bay 3 bursts. An operator slips and is injured. The investigation finds the near-miss was known on your shift. |
| **S23 A** | Two weeks later | Swap approved, logistics called. Done in 30 seconds. Eva goes back to her station. | Two weeks later. Everyone on line B now comes straight to you. Your desk is buried in small requests, and Eva has stopped trying. |
| **S24 A** | The following weeks | You make your point on the floor. Josef nods and says nothing. Radka, passing by, looks satisfied. | The following weeks. Josef does exactly what he is told and nothing more. When the press jams, nobody volunteers the trick that fixes it. |
| **S25 A** | Next month *(only if `SHORTCUT_NORM` is set)* | The fixture is ordered. The ramp-up curve will look good. Josef takes the news without comment. | Next month. An operator in the press area injures a hand on the clinch press. The line stops for the investigation. |

**S25 A** is conditional: the delayed effect and `outcomeLater` apply only when `SHORTCUT_NORM` is set. Without the flag there is no consequence card.

---

## Task 2 — Add callbacks within chapters

### Problem
The chapters `office_project` and `shop_coordinator` contain no callbacks that can fire within the chapter, so players of those chapters never see the flag mechanic.

### New flags and callbacks

**Chapter `office_project` (S1 → S3)**
- **S1 A** sets `MAREK_COLD`.
- **S1 B** sets `MAREK_ALLY`.
- Callbacks in **S3, option D** ("Absorb it quietly"):
  - `MAREK_ALLY`: `Team −1` instead of −2. Callback text: *"Marek hears about the Contech problem and offers to rebuild two of the parts himself."*
  - `MAREK_COLD`: `Team −3` instead of −2. Callback text: *"Marek refuses to help. 'Not my project, as you made very clear.' The rest of the team carries it alone."*

**Chapter `shop_coordinator` (S17 → S18 → S19)**
- **S17 B** sets `SNITCH_LABEL`.
- Callback in **S18, options B and C**: `SNITCH_LABEL` → additional `Team −1`. Callback text: *"The veterans already see you as the one who goes upstairs."*
- **S18 C** sets `ROTATION_RESET`.
- Callback in **S19, option C**: `ROTATION_RESET` → `Energy 2` instead of 3. Metric deltas unchanged. Callback text: *"After the rotation board, the group gives your stopwatch a chance and helps you time the walk."*

Show the callback text whenever a callback modifies an option, in the same style as existing callbacks.

---

## Task 3 — Fix role breaks in shared scenarios

### 3a. Chapter composition (`chapters.json`)
- Remove **S16** from `office_project` and `shop_coordinator`. In S16 the player decides on someone's bonus and promotion, which a role without formal authority can't do.
- Chapters without formal authority keep S15.

### 3b. Shopfloor variants of S12, S15 and S16
Add an environment variant (`office` / `shop`) for these scenarios. Use the variant that matches the chapter's environment. **Options, deltas, Energy costs, flags and callbacks stay identical.** Only the setting text, character descriptions and situation text change. Use the existing option texts unless a replacement is given below.

**S12 — shop variant**
- Characters:
  - **You:** Production manager, final assembly. Four Meister and about 180 operators report to you.
  - **Josef:** One of your Meister.
  - **The Board:** Has cancelled the planned third shift for the plug-in hybrid ramp-up. Many operators had counted on the shift allowances and the extra overtime.
- Situation: *Behind closed doors you argued against the cancellation and lost. The Board expects you to announce it at tomorrow's shift meetings. Until then, the decision is confidential.*
- Option B outcome: *"The Board likes how smoothly the message lands. At the shift meetings nobody buys it, and the operators who had counted on the shift allowances stop believing what you tell them."*
- Option D text: *"Brief your Meister the evening before."* Outcome: *"The Meister feel trusted and prepare their shifts. Someone leaks the news to the canteen before the official announcement, and the Board notices."*
- On the shop path, the `HANNAH_*` callbacks do not fire (no change to the engine is needed if unset flags already mean "no modifier").

**S15 — shop variant**
- Characters:
  - **You:** Teamsprecher, Meister or production manager (text adapted by role as before).
  - **Plant director Brandt:** Proud of his "high standards".
  - **Lenka:** Young quality inspector.
- Situation: *The walls of the hall carry posters saying "We lead by serving" and "Mistakes make us better." At the morning meeting with the plant director, Lenka reports that an audit car failed the water test and three days of production need to be checked. Brandt cuts in: "I don't want problems, I want solutions. Who signed off on this?" The room goes silent. Lenka looks at the floor.*
- Option B text: *"Lenka's check caught it before the customer did. That's worth something. Let's look at the options."*
- Replace "Mia" with "Lenka" in all option texts and outcomes of the shop variant.

**S16 — shop variant** (used in `shop_meister`)
- Characters:
  - **You:** Meister (text adapted by role).
  - **Viktor:** The best rework specialist on the shift. Fixes anything, fast and brilliant, and abrasive.
- Situation: *Viktor interrupts colleagues, keeps his tricks to himself, and younger operators are afraid to ask him anything. Two good operators have hinted that they want to move to another shift because of him. Ramp-up is in five months, and nobody else can do the complex rework.*
- Option B text: *"Tie rewards to behaviour. Give Viktor specific examples and make it clear that his specialist allowance and the senior technician role he wants depend on how he treats people."*

---

## Task 4 — UX quick wins

1. **Hide the competency until after the decision.** In `PlayScreen.tsx`, don't show the "Competency: …" line before the choice. Show it in the debrief instead. The scientific anchors stay in the debrief as before.
2. **Back link.** Add a "← Back to roles" link in the `PlayScreen.tsx` header. If a chapter is in progress, ask for confirmation before leaving (one simple confirm step, no browser `alert`/`confirm` dialog; use an in-app confirmation).
3. **Optional, if time allows:** a small inline SVG line chart in `ChapterSummary.tsx` showing Team, Standing and Result across the scenarios of the chapter. No scores, no grades.

---

## Task 5 — Demo route in README

Replace the current 90-second demo script with a route that shows the three differentiators: **a delayed consequence card**, **a flag callback** and **an option locked by Energy**.

Suggested route (verify it against the engine and adjust if needed):
- Chapter `shop_coordinator` (Energy 6).
- **S17 → option C** (Energy 2). Sets up the delayed "Safety audit" consequence.
- **S18:** the consequence card from S17 C appears at the start. Choose **option C** (Energy 3). Sets `ROTATION_RESET`.
- **S19:** Energy is now 1. Options C and D should be locked if the engine disables options costing more than the remaining Energy. Option C also shows the `ROTATION_RESET` callback text.

If the engine does not lock options above the remaining Energy, find a different route in any chapter that shows all three effects, and document it. Add an automated test that plays the documented route and asserts all three effects occur.

---

## New tests

1. **No-free-lunch under callbacks:** For every option, compute the effective deltas for every relevant flag combination (including callback modifiers) and assert at least one of Team, Standing or Result is negative (immediate or delayed).
2. **Delayed text completeness:** Every option with a delayed effect has non-empty `outcomeToday`, `outcomeLater` and `laterLabel` in EN, CS and DE.
3. **Chapter composition:** S16 is not in `office_project` or `shop_coordinator`.
4. **Variants:** Shop chapters load the `shop` variant of S12, S15 and S16 where one exists.
5. **Demo route:** The route in the README triggers a consequence card, a callback and a locked option.

## Done when
- All existing and new tests pass.
- Playing S17 A shows only the "today" text after the choice, and the "next week" text on the consequence card.
- No scenario in a shop chapter mentions engineers, gate reviews or design work.
- README contains the new demo route.
