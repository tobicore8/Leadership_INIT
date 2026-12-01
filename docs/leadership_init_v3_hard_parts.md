# Leadership INIT — Scenario Catalog v3 draft: The hard parts of the job (S26–S36)


## Overview

Eleven new scenarios (S26–S36) cover the hard, everyday parts of the job that the v2 catalog leaves out: reviews, targets, underperformance, absence, conflict, pay, probation, and the cases where HR has to be involved. They are drafts in the v2 format, ready for review before anything goes into `content/scenarios/`.

**What these scenarios train.** The judgement call inside each procedure, not the procedure itself. Probation length, sick-note rules, reporting duties and dismissal procedures differ by company and country, and they are HR's and Legal's job. So the scenarios never state a rule; they only say "the company's guidelines" and leave the detail to HR. The same text works in every country, and the learning point stays: know your guidelines before you need them, and handle the human part well.

**v2 rules these drafts follow.**

- Metrics Team, Standing, Result; deltas −3 to +2; every option lowers at least one metric, now or later.
- Energy 0–3 per option. The option the research favours usually costs Energy and a metric, but not always: S26 C, S31 C and S36 D are expensive and still go wrong, so players can't just pick the most expensive option.
- Delayed effects in every scenario, so the "consequences show up later" mechanic carries this chapter.
- Returning characters from Chapter 2 (Ben, Jana, Sofia, Sam, Maya, Hannah, Tomasz) and callbacks to existing flags (`FAVOURITISM`, `BLURRED_BOUNDARY`, `HANNAH_ALLY`, `HANNAH_CYNIC`, `CONTROLLING_BURNED`).

**Two proposed new fields** (not in v2 yet; need your OK before implementation):

- **Reflection question:** one question for the player's own job, shown after the debrief.
- **Try this on Monday:** one practical tool in two or three lines.

New characters: **Petra Lang**, Head of Exterior Engineering (your boss); **Nikola**, your first hire; **Richard Hahn**, programme manager in another department.

## Scenario 26: The Curve

- **Topic:** Yearly review, ratings under a forced distribution.
- **Chapter:** New team lead (year one).
- **Competency:** Rating on evidence, separating friendship from assessment, explaining a rating.
- **Anchors:** Scullen, Bergey & Aiman-Smith (2005); Grote (2005); Colquitt (2001).

### Characters

- **You:** Team Lead, Exterior Engineering, eight engineers. Your first review round.
- **Ben:** Your friend for years. Solid, well liked, keeps the team's mood up. Did a good, unremarkable year.
- **Jana:** The strongest engineer technically. Blunt, not popular. Delivered the B-pillar redesign that saved the Kestrel crash test.
- **Petra Lang:** Head of Exterior Engineering, your boss. Runs the calibration meeting.

### Situation

HR's rule for this round: at most two "Exceeds" per team of eight. You have three candidates: Jana, Tomasz, and Ben. Ben has mentioned twice that "this year should finally be my year". Calibration with Petra and the other leads is on Thursday. Ratings decide the bonus.

### Options

**A — Ben and Tomasz get the slots**

- Ben holds the team together, and Jana gets enough recognition anyway.
- `Team +1 · Standing −1 · Result −1 · Energy 0`
- `Delayed (when ratings are published): Team −1`
- *Outcome:* Ben is happy. In calibration Claire asks why the B-pillar engineer is only "Meets"; you don't have a good answer.
- *Later:* Jana reads her rating, asks for the criteria in writing and stops volunteering for anything.
- *Sets flag:* `JANA_PASSED_OVER`

**B — Rate on documented results, tell Ben yourself**

- Jana and Tomasz get "Exceeds". You tell Ben before the letter arrives, with three concrete examples of what would get him there next year.
- `Team −1 · Standing +1 · Result +1 · Energy 2`
- *Outcome:* Ben goes quiet and asks whether your friendship counted against him. A week later he asks for one of the examples as a project.
- *Sets flag:* `RATED_ON_EVIDENCE`

**C — Fight the curve**

- Argue in calibration that your team deserves three "Exceeds", with a slide of evidence for each.
- `Team +2 · Standing −2 · Result 0 · Energy 3`
- `Delayed (after calibration): Standing −1`
- *Outcome:* Your team hears you fought for them.
- *Later:* Petra holds the line, and the other leads now see you as the one who inflates. You still have to choose, three days later, under more pressure.

**D — Everyone "Meets"**

- No "Exceeds" at all, so nobody feels passed over.
- `Team 0 · Standing −1 · Result 0 · Energy 0`
- `Delayed (next quarter): Result −1`
- *Outcome:* Petra asks whether you are avoiding the decision.
- *Later:* Jana and Tomasz conclude that effort makes no difference here. Their pace drops to the team average.

### Callbacks

- `FAVOURITISM` (Scenario 7A): the team already sees Ben as your favourite. Option A: Team −1 instead of +1.
- `BLURRED_BOUNDARY` (Scenario 4A): Ben expected the slot as a friend. Option B: Team −2 instead of −1.

### Debrief

Forced distribution makes managers differentiate, but its benefits shrink quickly after the first years and it damages collaboration when people see it as unfair (Scullen, Bergey & Aiman-Smith, 2005; Grote, 2005). What makes a hard rating acceptable is the process: clear criteria, evidence, and an explanation given in person (Colquitt, 2001). Option C feels loyal but spends your credibility on a rule you can't change. Option A is the friendship test from Scenario 7, with a bonus attached.

**Reflection question:** Which of your ratings would you be comfortable explaining to the whole team, with your evidence?

**Try this on Monday:** Keep one line per person per month: what they delivered and one example. At review time you rate the year, not the last six weeks.

## Scenario 27: The Target Set Before the Cut

- **Topic:** KPIs and targets you can no longer reach.
- **Chapter:** New team lead (year one).
- **Competency:** Honest reporting, renegotiating a target, protecting the team from impossible goals.
- **Anchors:** Locke & Latham (2002); Ordóñez, Schweitzer, Galinsky & Bazerman (2009).

### Characters

- **You:** Team Lead.
- **Petra Lang:** Your boss. Reports the department's KPIs to the programme board every month.
- **The team:** Eight engineers, already doing some overtime.

### Situation

In January your team got its target: 120 released drawings for the Kestrel tooling freeze by the end of June. In March, Purchasing cut your two contractors. Your honest forecast is now about 95. The dashboard still shows green, because it counts drawings *started*, not *released*. The next board report is on Monday.

### Options

**A — Keep it green and push**

- Say nothing yet, ask for Saturday shifts and hope the gap closes.
- `Team −1 · Standing +1 · Result +1 · Energy 0`
- `Delayed (end of June): Standing −2`
- *Outcome:* Petra's report stays clean. Two engineers start asking about holiday they can't take.
- *Later:* You land at 104. The gap surfaces two weeks before the freeze, when nobody can do anything about it. Petra has to correct three months of green reports.
- *Sets flag:* `KPI_MASSAGED`

**B — Tell Petra now, with options**

- Bring the forecast of 95, the 25 drawings that are critical for tooling, and three ways out: drop non-critical scope, buy capacity back, or move the freeze.
- `Team +1 · Standing −1 · Result +1 · Energy 2`
- *Outcome:* Petra is irritated that she has to change her board slide. She picks the scope option, and the team stops working Saturdays.

**C — Let the team find the way**

- Put the gap in front of the team and ask them how to get as close to 120 as possible.
- `Team +2 · Standing −1 · Result −1 · Energy 3`
- `Delayed (end of June): Result +1`
- *Outcome:* Two afternoons of planning instead of drawing. The team suggests reusing carry-over parts from the previous model.
- *Later:* You release 108. Petra hears about the gap only from the final number.

**D — Go above Petra**

- Raise the contractor cut directly with the programme manager, so the board hears it from the source.
- `Team +1 · Standing −2 · Result +1 · Energy 1`
- *Outcome:* The programme manager restores one contractor. Petra finds out from him, not from you.

### Callbacks

- `CONTROLLING_BURNED` (Scenario 10A): Controlling already distrusts your team's numbers. Option A: delayed Standing −3 instead of −2.

### Debrief

Specific, hard goals raise performance, but only while people believe they can reach them (Locke & Latham, 2002). Once a target is clearly out of reach, it stops motivating and starts pushing people to cut corners and report what looks good (Ordóñez et al., 2009). Option A turns a planning problem into a trust problem. Option C is strong for the team, but a forecast you keep to yourself still leaves your boss surprised.

**Reflection question:** Which of your KPIs measures activity rather than the result someone actually needs?

**Try this on Monday:** Report every target with three numbers: target, current forecast, and what would close the gap. Green means the forecast, not the effort.

## Scenario 28: The Third Conversation

- **Topic:** Underperformance over months, and when to start the formal process.
- **Chapter:** New team lead (year one). Follows Scenario 8.
- **Competency:** Being clear and kind at the same time, knowing when to involve HR.
- **Anchors:** Green & Mitchell (1979); Manzoni & Barsoux (1998); Kluger & DeNisi (1996).

### Characters

- **You:** Team Lead.
- **Sofia:** Former peer. After your talk in Scenario 8 her work improved for two months. Since then the errors are back.
- **Martin Weber:** HR business partner for your department.

### Situation

Four months later, two more of Sofia's drawings went to the supplier with wrong tolerances. You have had two conversations about it. In the second one she told you she is going through a divorce and sleeps badly. Martin from HR says the next step would be a formal improvement plan: written goals, eight weeks, documented check-ins.

### Options

**A — More time, and you check her work**

- Hold off on anything formal. You check her drawings yourself before release until things calm down at home.
- `Team +1 · Standing −1 · Result −1 · Energy 2`
- `Delayed (two months later): Team −1`
- *Outcome:* Sofia is grateful. Your own work slides into the evenings.
- *Later:* Others notice their drawings get normal reviews and Sofia's get yours. Someone asks whether "going through something" is now how you get a pass.
- *Sets flag:* `SOFIA_SHIELDED`

**B — Formal plan, with support**

- Start the improvement plan with Martin, but write it with Sofia: two clear goals, a weekly check-in, and the employee assistance programme for the divorce.
- `Team −2 · Standing +1 · Result +1 · Energy 3`
- `Delayed (after eight weeks): Result +1`
- *Outcome:* Sofia cries in the meeting and calls it a warning. Sam asks you at lunch whether everyone is now one mistake away from HR.
- *Later:* She meets both goals. In the last check-in she says the clear standard helped more than the patience did.

**C — Move her quietly**

- Give her less critical work, such as documentation and change requests, without a formal process and without saying why.
- `Team −1 · Standing 0 · Result +1 · Energy 1`
- *Outcome:* The errors stop. Sofia works out that she has been sidelined and starts doing the minimum.
- *Sets flag:* `SOFIA_SIDELINED`

**D — Hand it to HR**

- Ask Martin to take it from here; HR knows the process better than you do.
- `Team −2 · Standing −1 · Result 0 · Energy 0`
- *Outcome:* Martin sends Sofia an invitation she doesn't understand. She tells you, "You just handed me over." Martin reminds you that the plan needs her manager in the room.

### Callbacks

- `BLURRED_BOUNDARY` (Scenario 4A): Sofia still sees you as a friend first. Option B: delayed Result +0 instead of +1, because she does not take the plan seriously at first.

### Debrief

Leaders tend to explain poor performance by the person rather than the situation, and then respond with more control (Green & Mitchell, 1979). Once someone is labelled weak, they get less trust and less autonomy, and performance drops further: the set-up-to-fail syndrome (Manzoni & Barsoux, 1998). Option C is the quiet version of that. Support and a clear standard are not opposites: the formal plan is often the fairest option, because it says exactly what "good enough" means and gives a date. You are not her therapist; the assistance programme is.

**Reflection question:** Is there someone in your team you are protecting from a conversation, and who pays for that?

**Try this on Monday:** Say the two parts separately. "I'm sorry about what's going on at home, and here is what I can offer." Then: "The standard for the work stays the same, and here is what it is."

## Scenario 29: Mondays

- **Topic:** A pattern of short absences.
- **Chapter:** New team lead (year one). Shopfloor variant below.
- **Competency:** Raising a pattern without diagnosing, fairness to the people who cover.
- **Anchors:** Harrison & Martocchio (1998); Johns (2010).

### Characters

- **You:** Team Lead.
- **Tomasz:** Engineer, based at the plant, joins remotely. Good work when he is there.
- **Maya:** Has covered Tomasz's plant meetings four times this quarter.

### Situation

Tomasz has called in sick on five of the last eight Mondays, always for one day, and always within the company's absence rules. In the team chat someone posted a calendar emoji next to "Tomasz's long weekend". Maya asks you, half joking, whether the Monday rule also applies to her.

### Options

**A — Leave it; sick leave is private**

- `Team 0 · Standing 0 · Result −1 · Energy 0`
- `Delayed (next month): Team −1`
- *Outcome:* Nothing changes on Mondays.
- *Later:* Maya stops covering without being asked. Two plant meetings happen without Exterior, and a tooling change goes through without your input.

**B — A return-to-work talk**

- After his next absence, a short private talk: "I've noticed a pattern on Mondays. How are you? Is there anything at work that makes Mondays hard?" No questions about diagnosis.
- `Team +1 · Standing 0 · Result −1 · Energy 2`
- *Outcome:* Tomasz is defensive at first. Then he says he drives four hours every weekend to care for his father, and Mondays are when it catches up with him. You agree that he works from home on Mondays and moves the plant meetings to Tuesdays. The re-planning costs the team a week.
- *Sets flag:* `TOMASZ_TRUSTS`

**C — Ask HR for a note from day one**

- Ask HR to require a doctor's note from Tomasz's first day of absence.
- `Team −1 · Standing +1 · Result +1 · Energy 1`
- *Outcome:* The Monday absences stop. Tomasz comes in, does exactly his hours and no longer joins anything optional. The team reads it as a warning to everyone.

**D — Make it a team rule**

- Announce in the team meeting that absences have to be reported to you by 8 am with a reason.
- `Team −2 · Standing 0 · Result 0 · Energy 1`
- `Delayed (two weeks later): Standing −1`
- *Outcome:* Everyone knows who the rule is for.
- *Later:* HR tells you the rule goes beyond the company's absence guidelines and has to be withdrawn.

### Shopfloor variant

Tomasz is an operator on line 3 in your shift. When he is missing on Monday morning, the Teamsprecher covers his station and the line runs one person short until the jumper arrives. Option B's outcome: you move him to the late shift on Mondays. Numbers stay the same.

### Debrief

Absence has many causes at once: health, caring duties, attitudes to the job, and the absence norms of the group (Harrison & Martocchio, 1998). The opposite problem, people coming to work sick, costs just as much and is harder to see (Johns, 2010). Your job is to notice a pattern and ask about work, never to diagnose. Option D shows why: what a manager may ask about sickness is set by the company's guidelines, and HR knows the limits. Ignoring the pattern (A) is not neutral; the people who cover pay for it.

**Reflection question:** Who in your team quietly covers for someone else, and do you know it?

**Try this on Monday:** After any absence, a two-minute check-in: "Welcome back. Are you OK to work? Is there anything you need from me?" Do it for everyone, every time, so it is never a signal.

## Scenario 30: Two People, One Team

- **Topic:** Conflict between two team members.
- **Chapter:** New team lead (year one). Shopfloor variant below.
- **Competency:** Mediating early, keeping a conflict about the work, not taking sides by friendship.
- **Anchors:** Jehn (1995); De Dreu & Weingart (2003).

### Characters

- **You:** Team Lead.
- **Jana:** Strongest engineer technically. Blunt.
- **Maya:** Your close colleague for years. Fast, pragmatic, well liked.

### Situation

In last week's design review Jana called Maya's door-seal concept "amateur work" in front of the supplier. Since then they only talk by email, with you in copy. Today there are eleven emails between them about one bracket. Two engineers have started eating lunch with one or the other. The seal design is due in three weeks.

### Options

**A — Separate them**

- Give Jana the bracket and Maya the seal, so they don't have to work together.
- `Team +1 · Standing 0 · Result −1 · Energy 1`
- `Delayed (six weeks later): Result −1`
- *Outcome:* The email storm stops.
- *Later:* The bracket and the seal meet at one interface. Neither checked the other's side, and the first prototype leaks.

**B — One meeting, two rules**

- Sit down with both. First the technical question: which seal concept and why. Then the working rules: disagreement in reviews is welcome, judging the person is not.
- `Team +2 · Standing 0 · Result −1 · Energy 3`
- *Outcome:* Two hours that feel like ten. Jana apologises for "amateur" but not for the critique. Maya admits the critique was partly right. The seal slips a week.
- *Sets flag:* `CONFLICT_ADDRESSED`

**C — "Be professional"**

- Tell both separately that you expect them to behave like professionals, or it goes to Petra.
- `Team −1 · Standing +1 · Result +1 · Energy 0`
- `Delayed (three weeks later): Result −1`
- *Outcome:* The tone in emails becomes polite. The copies to you continue.
- *Later:* A tolerance question between them falls into the gap; each assumed the other had checked.

**D — Back the one who is right**

- On the facts, Jana's critique of the seal is correct. Say so in the next review and move on.
- `Team −1 · Standing +1 · Result +1 · Energy 1`
- *Outcome:* The design improves. Maya feels publicly corrected by her old friend; the lunch groups become camps.

### Shopfloor variant

Jana and Maya are two experienced operators on the same station group in your shift. Jana called Maya's work "sloppy" in front of the whole shift at the start-of-shift meeting. Since then they refuse to rotate onto each other's stations, and the Teamsprecher has to plan around them. Option A becomes "put them on different shifts"; Option C's warning goes through the Meister. Numbers stay the same.

### Callbacks

- `BLURRED_BOUNDARY` (Scenario 4A): Maya expects you on her side. Option D: Team −2 instead of −1.
- `JANA_PASSED_OVER` (Scenario 26A): Jana reads Option B as you protecting Maya again. Option B: Team +1 instead of +2.

### Debrief

Teams have two kinds of conflict. Task conflict is disagreement about the work; relationship conflict is personal. Relationship conflict clearly hurts team performance, and task conflict often turns into it when nobody steps in (Jehn, 1995; De Dreu & Weingart, 2003). Option B separates the two: it keeps the useful technical disagreement and stops the personal part. Separating people (A) removes the symptom and moves the conflict to the interface. Backing the expert (D) can be right on the facts and still turn a review into a verdict on a person.

**Reflection question:** Which disagreement in your team is still about the work, and which has become about the people?

**Try this on Monday:** When two people copy you into their argument, reply to both with one line: "Let's take 30 minutes together tomorrow," and stop answering the emails.

## Scenario 31: The Raise You Can't Give

- **Topic:** A pay request during a budget freeze.
- **Chapter:** New team lead (year one).
- **Competency:** Not promising what you don't control, explaining a "no", retention without money.
- **Anchors:** Adams (1965); Greenberg (1990); Colquitt (2001).

### Characters

- **You:** Team Lead. You can propose pay changes; Petra and HR decide.
- **Jana:** Strongest engineer technically. At the bottom of her salary band.
- **Petra Lang:** Your boss.

### Situation

Jana asks for a 12% raise. A supplier has offered her a senior role, and she says she would rather stay. Last week Petra announced a freeze: no salary changes outside the annual round, which is eight months away. Jana wants an answer by Friday.

### Options

**A — "Leave it with me"**

- Tell her you'll make sure it happens in the next round.
- `Team +1 · Standing 0 · Result 0 · Energy 0`
- `Delayed (next salary round): Team −2 · Standing −1`
- *Outcome:* Jana turns down the offer.
- *Later:* The round brings 3% for everyone. Jana resigns and tells the team you promised her twelve.
- *Sets flag:* `BROKEN_PROMISE`

**B — An honest "not now", and what you can do**

- Tell her clearly that no raise is possible before the round, and why. Then offer what you control: the lead on the next facelift package, a training budget, and a written case from you to Petra for the round.
- `Team +1 · Standing −1 · Result 0 · Energy 2`
- *Outcome:* Jana is disappointed and says she'll give it six months. Petra is not pleased to receive a pay case in a freeze, but takes it.

**C — Push for an exception now**

- Take it to Petra and HR as a retention case and ask for a counter-offer.
- `Team 0 · Standing −1 · Result +1 · Energy 3`
- `Delayed (two months later): Team −1`
- *Outcome:* After two weeks of meetings, Petra approves 6% as an exception. Jana stays.
- *Later:* Pay is not as secret as people think. Two others learn that resigning gets you a raise in a freeze, and one of them tries it.

**D — "If it's about money, take the offer"**

- `Team −1 · Standing +1 · Result −1 · Energy 0`
- *Outcome:* Jana takes the offer. Petra appreciates that you held the line on the freeze. Her last day is in five weeks, in the middle of the Kestrel tooling freeze.

### Callbacks

- `JANA_PASSED_OVER` (Scenario 26A): the rating is part of why she is looking. Option B: Team 0 instead of +1; your written case is less credible after rating her "Meets".
- `RATED_ON_EVIDENCE` (Scenario 26B): your case for Jana is backed by her rating. Option C: Standing 0 instead of −1.

### Debrief

People judge pay by comparison, with colleagues and with the market (Adams, 1965). That is why exceptions rarely stay private (C). How a "no" is delivered matters almost as much as the "no" itself: in Greenberg's (1990) study, a pay cut that was explained thoroughly and respectfully led to far less retaliation than one that wasn't. Option A is the most common mistake of new leaders: a promise about something you don't control turns a disappointment into a betrayal.

**Reflection question:** What have you promised your team recently that someone else has to approve?

**Try this on Monday:** When you can't say yes, say three things: what you can't do, why, and what you can do instead, with a date.

## Scenario 32: Four Weeks Left

- **Topic:** Hiring and the end of the probation period.
- **Chapter:** New team lead (year one).
- **Competency:** Correcting your own hiring decision, setting expectations early.
- **Anchors:** Staw (1976); Manzoni & Barsoux (1998).

### Characters

- **You:** Team Lead.
- **Nikola:** Your first hire. Friendly, helpful, the team likes him.
- **Petra Lang:** Your boss. She had doubts in the interview; you convinced her.
- **Leo:** Has been reworking Nikola's surface data for two months without complaining.

### Situation

Nikola's probation ends in four weeks. His output is clearly below what the role needs: his CAD data needs heavy rework, and he misses about half his deadlines. You have mentioned it in passing, but never as "this decides your probation". Petra asks: "Are we confirming him?"

### Options

**A — Confirm him; he'll grow into it**

- `Team +1 · Standing 0 · Result −1 · Energy 0`
- `Delayed (six months later): Result −2`
- *Outcome:* Nikola is relieved. Petra raises an eyebrow and signs.
- *Later:* Nothing has changed except that letting him go is now much harder. Leo asks to move to another team.
- *Sets flag:* `NIKOLA_CONFIRMED`

**B — Four honest weeks**

- Tell Nikola today, in writing too, that his probation is at risk, and name three things that have to change in four weeks. Weekly check-ins. Decide on the evidence.
- `Team −1 · Standing +1 · Result +1 · Energy 3`
- *Outcome:* Nikola is shocked: "Why are you only telling me now?" He improves on two of the three points. You end the probation with a clear decision and he hears every reason for it.

**C — End it now**

- Ask HR to end the probation without further conversation, while it is still simple.
- `Team −2 · Standing +1 · Result +1 · Energy 1`
- *Outcome:* Nikola leaves within two weeks. The team didn't see it coming and starts wondering who is next.

**D — Ask HR to extend the probation**

- `Team +1 · Standing −1 · Result −1 · Energy 1`
- `Delayed (three months later): Result −1`
- *Outcome:* HR explains what the guidelines allow: no simple extension, only a new arrangement that needs his agreement. Two weeks pass.
- *Later:* You face the same decision with less time and the same evidence.

### Callbacks

- `LEO_DEPENDENT` (Scenario 5A): Leo still waits for your approval on everything and doesn't flag the rework. Option A: delayed Result −2 arrives without warning.
- `LEO_GROWING` (Scenario 5B/C): Leo has documented the rework, so you have evidence. Option B: Energy 2 instead of 3.

### Debrief

People who made a decision tend to invest more in it when it starts failing, to prove it was right: escalation of commitment (Staw, 1976). Your first hire is exactly that trap. The probation period is the cheapest moment to correct a hiring mistake, but only if the person knew early what was expected. Option B is the fair version and still hurts, because the honesty came late. Option C is formally simple and costs trust: the team saw no warning, so it feels arbitrary.

**Reflection question:** Which of your own decisions are you defending mainly because it was yours?

**Try this on Monday:** For every new hire, write down in week one what "passed probation" means, and review it with them in month two and month four.

## Scenario 33: "Please Don't Tell Anyone"

- **Topic:** A harassment report given in confidence.
- **Chapter:** Floating; inserted into every chapter. Shopfloor variant below.
- **Competency:** Knowing what you can and can't promise, protecting the person who speaks up.
- **Anchors:** Cortina & Magley (2003); Edmondson (1999).

### Characters

- **You:** Leader (any level).
- **Maya:** Member of your team.
- **Richard Hahn:** Senior programme manager in another department. Influential, well connected.

### Situation

After a meeting Maya closes the door. She tells you that Richard Hahn has commented on her looks several times in project meetings and last week stood far too close to her at the coffee machine and put his hand on her back. "Please don't tell anyone. I just wanted someone to know. I don't want to be the one who makes trouble."

### Options

**A — Promise to keep it to yourself**

- "Of course. It stays between us. Tell me if anything else happens."
- `Team +1 · Standing 0 · Result 0 · Energy 0`
- `Delayed (two months later): Team −1 · Standing −2`
- *Outcome:* Maya is relieved.
- *Later:* A trainee in another team files a complaint about Hahn. In the investigation it comes out that you knew two months earlier and did nothing.
- *Sets flag:* `KNEW_AND_STAYED_SILENT`

**B — Discretion yes, secrecy no**

- Thank her. Tell her honestly that you can't keep this to yourself, because the company's guidelines require you to act. Explain what happens next: who you will inform, that she will be involved in every step, and that retaliation is not allowed. Ask what she needs right now, for example not being in meetings with Hahn.
- `Team −1 · Standing +1 · Result −1 · Energy 3`
- *Outcome:* Maya is angry at first: "I told you so you'd listen, not so you'd report it." The next day she comes to the meeting with HR. You rearrange the project meetings so she doesn't sit with Hahn, which costs a week of coordination.
- *Sets flag:* `SPOKE_UP_SAFE`

**C — Deal with Hahn yourself**

- Have a quiet word with Hahn and tell him to stop.
- `Team 0 · Standing −2 · Result 0 · Energy 2`
- `Delayed (three weeks later): Team −1`
- *Outcome:* Hahn denies everything and asks who said it.
- *Later:* Hahn works out it was Maya. She is dropped from a programme review she was due to present. There is no record that anything was reported.

**D — Point her to HR**

- Tell her she should report it herself and send her the link to the complaints process.
- `Team 0 · Standing 0 · Result 0 · Energy 0`
- `Delayed (two months later): Standing −1`
- *Outcome:* Maya says "OK" and doesn't report it.
- *Later:* As in Option A, it comes out that her manager knew. Sending a link didn't count as acting.

### Shopfloor variant

Maya is an operator. Hahn is a senior setter who moves between lines and decides who gets trained on the new robot cell. The report happens in the break room at the end of the shift. Option B's rearrangement: Hahn no longer sets up Maya's line. Numbers stay the same.

### Debrief

Many people who experience mistreatment at work don't report it, because speaking up often brings retaliation, especially when the other person has more power (Cortina & Magley, 2003). That is why the first person they tell matters so much. In most companies' guidelines, a manager who learns of harassment has to act, whatever the person asks. You can promise discretion, not secrecy. Option A feels loyal and leaves Maya, and the next person, unprotected. Option C protects nobody: it warns the accused and identifies the person who spoke up.

**Reflection question:** Do you know exactly whom you would have to inform, and what your company requires of you, before someone closes the door?

**Try this on Monday:** Learn one sentence: "Thank you for telling me. I'll handle this as discreetly as I can, but I can't promise to keep it secret, because I have to protect you and others. Here is what happens next." Then look up your company's complaint process, before you need it.

## Scenario 34: The Disclosure

- **Topic:** A team member tells you about a mental health problem.
- **Chapter:** New team lead (year one).
- **Competency:** Responding to a disclosure, adjusting the work without becoming the therapist, confidentiality.
- **Anchors:** Brohan et al. (2012); Ragins (2008).

### Characters

- **You:** Team Lead.
- **Sam:** Your close colleague for years, now in your team. Usually the one who makes the team laugh.

### Situation

In your one-on-one Sam tells you he has been diagnosed with depression. He is in treatment and has started medication. Concentrating is hard, and some mornings he can barely get going. He wants to keep working and asks you not to tell the team. His part of the crash-load analysis is due in three weeks.

### Options

**A — "Take time off until you're better"**

- `Team −2 · Standing 0 · Result −1 · Energy 0`
- *Outcome:* You mean it kindly. Sam hears that he is a problem to be removed. He says he's fine, goes back to his desk and doesn't raise it again.
- *Sets flag:* `SAM_CLOSED_UP`

**B — Listen, then adjust the work together**

- Thank him for telling you. Ask what would help at work: flexible start times, fewer parallel tasks, a clear priority list. Agree together what, if anything, the team hears ("Sam is focusing on the crash loads"). Point him to occupational health and the assistance programme, and agree a short weekly check-in.
- `Team +2 · Standing 0 · Result −1 · Energy 3`
- *Outcome:* Sam starts at ten and drops two side tasks. The analysis is a week late. Petra asks why; you tell her it's a capacity issue and nothing more.

**C — Respect his privacy and change nothing**

- Thank him and leave everything as it is, so he doesn't feel singled out.
- `Team 0 · Standing 0 · Result 0 · Energy 0`
- `Delayed (three weeks later): Team −1 · Result −1`
- *Outcome:* Sam seems relieved.
- *Later:* He misses the deadline by two weeks and is ashamed. He says, "I told you, and nothing changed."

**D — Quietly take work off him**

- Redistribute half his tasks to others without discussing it with him.
- `Team −1 · Standing 0 · Result +1 · Energy 1`
- *Outcome:* The analysis is on time. Sam notices he has been taken off things without being asked. Two colleagues ask why their workload went up and Sam's went down.

### Callbacks

- `BLURRED_BOUNDARY` (Scenario 4A): Sam talks to you as a friend, not as his manager. Option B: Energy 2 instead of 3, because the conversation is easier; but you also tell him you'll handle it as his team lead, not only as his friend.

### Debrief

The main reason people don't disclose a mental health problem at work is fear of being treated differently, and how the first conversation goes decides whether they ask for help again (Brohan et al., 2012; Ragins, 2008). The person disclosing already decided to keep working; your job is to make that workable, not to decide for them (A) or behind their back (D). You don't need details about the diagnosis, and you shouldn't share any. Adjusting the work is your job; treatment is not.

**Reflection question:** If someone told you this tomorrow, do you know what support your company offers and how to reach it?

**Try this on Monday:** Three questions for any disclosure: "What would help at work?", "What should the team know, if anything?", "When shall we check in again?"

## Scenario 35: The Expense Report

- **Topic:** A suspected rule breach by a top performer.
- **Chapter:** New team lead (year one).
- **Competency:** Same rules for everyone, not investigating yourself, not covering up.
- **Anchors:** Treviño (1992); Colquitt (2001).

### Characters

- **You:** Team Lead. You approve your team's expenses.
- **Hannah:** Senior engineer. Applied for your job (Scenario 6). Indispensable for the Kestrel crash-structure milestone in five weeks.

### Situation

Hannah's expense report lists a supplier visit in Brno with a hotel night and dinner for two, €340. Yesterday the supplier's engineer mentioned in passing that they haven't seen anyone from Nordwerk since spring. The code of conduct says managers must report suspected misconduct. Your approval is due today.

### Options

**A — Approve it; it's small**

- `Team 0 · Standing 0 · Result +1 · Energy 0`
- `Delayed (quarterly audit): Standing −2`
- *Outcome:* The milestone stays on track.
- *Later:* An audit finds three similar reports, all approved by you. The question is no longer about Hannah but about your approvals.
- *Sets flag:* `LOOKED_AWAY`

**B — Ask, then report if it doesn't add up**

- Don't approve yet. Ask Hannah neutrally for the receipts and the meeting notes. If the explanation doesn't hold, pass it to Compliance and let them investigate.
- `Team −1 · Standing +1 · Result −1 · Energy 2`
- *Outcome:* Hannah says she combined the visit with a private trip and "mixed up the dates". The receipts don't match. You report it. Compliance takes over, and Hannah is off the project for two weeks during the review.

**C — Report straight to Compliance**

- Pass it on without asking Hannah anything.
- `Team −2 · Standing +2 · Result −1 · Energy 1`
- *Outcome:* Half of it turns out to be a booking error by the travel office; half doesn't. Hannah learns you reported her without a word and assumes it is about the job you both applied for.

**D — Settle it between you**

- Tell Hannah you noticed, ask her to pay back the €340, and leave it there.
- `Team +1 · Standing −1 · Result 0 · Energy 1`
- `Delayed (quarterly audit): Standing −1`
- *Outcome:* Hannah pays it back and is visibly relieved.
- *Later:* The audit finds the earlier reports. You knew and decided privately what counts as misconduct; that is now your problem too.

### Callbacks

- `HANNAH_CYNIC` (Scenario 6A): Hannah already believes you are against her. Option B: Team −2 instead of −1.
- `HANNAH_ALLY` (Scenario 6B): Hannah trusts you and tells the truth when you ask. Option B: Result 0 instead of −1; Compliance closes it faster.

### Debrief

How misconduct is handled shapes everyone's sense of justice, not only the person's: colleagues watch whether the rules apply to stars too (Treviño, 1992). Your job is neither to judge nor to investigate; it is to make sure the right people look at it. Asking for an explanation first (B) is fair, because many cases are honest mistakes. Deciding privately (D) is the trap for decent managers: it feels kind and makes you part of the problem. With a former rival, watch both ways: being harder to prove you're not biased, or softer to prove the same.

**Reflection question:** Is there a rule in your team that applies to everyone except the person you can't do without?

**Try this on Monday:** Find out who your compliance contact is and what "suspected misconduct" means in your company's code, before you need it.

## Scenario 36: The Name on the List

- **Topic:** Restructuring, choosing who goes, and delivering the news.
- **Chapter:** Leader of leaders. Shopfloor variant below.
- **Competency:** Fair process in a decision nobody likes, being present instead of distancing yourself.
- **Anchors:** Brockner et al. (1994); Folger & Skarlicki (1998); Colquitt (2001).

### Characters

- **You:** Senior Manager, three team leads, 25 engineers.
- **Hannah:** One of your team leads.
- **Martin Weber:** HR business partner.

### Situation

After the hybrid cancellation (Scenario 12), the department has to cut two of its 25 positions. You have to send HR two names by Friday, and the people affected will be told the following week. The legal side (selection rules, notice periods, works council involvement) is HR's; which roles the department can lose is your call.

### Options

**A — Each team lead proposes one name**

- `Team −1 · Standing 0 · Result 0 · Energy 1`
- `Delayed (three months later): Result −2`
- *Outcome:* The decision is spread out, and your leads hate you for it. Two of them pick the newest person in their team, not the least critical role.
- *Later:* One of the two was the only engineer who knew the new crash-simulation tool.

**B — Clear criteria, said to people's faces**

- Agree criteria with HR based on the skills the next phase of Kestrel needs. Choose the two roles yourself and document why. Tell both people personally with HR in the room, then tell the whole department the same day what happened and why.
- `Team −1 · Standing +1 · Result 0 · Energy 3`
- `Delayed (one month later): Team +1`
- *Outcome:* Two of the hardest conversations of your career. One of the two thanks you for telling him yourself.
- *Later:* The others don't like the outcome but understand how it was made. Nobody updates their CV in a panic.

**C — Let HR handle the conversations**

- You choose the names but stay out of the meetings, to protect your relationship with the team.
- `Team −2 · Standing −1 · Result 0 · Energy 0`
- *Outcome:* Both hear it from someone they have never met. The department hears it from the two of them, before you say anything.

**D — Fight the cut**

- Propose to save the money by cutting the contractor budget instead, and take it to the board.
- `Team +2 · Standing −2 · Result −1 · Energy 2`
- `Delayed (one month later): Team −1 · Standing −1`
- *Outcome:* Your team hears you are fighting for them.
- *Later:* The board says no. The cut goes ahead three weeks later, with less time to prepare the people affected.

### Callbacks

- `HANNAH_ALLY` (Scenario 6B, career mode only): Hannah backs your criteria in front of the other leads. Option B: Standing +2 instead of +1.
- `HANNAH_CYNIC` (Scenario 6A, career mode only): Hannah tells her team the criteria were made to fit names already chosen. All options: Team −1.

### Shopfloor variant

You are the production manager in final assembly. The third shift is cancelled (Scenario 12, shopfloor), and 14 temporary workers' contracts will not be extended. The Meister ask whether they should tell their people themselves. Option A becomes "each Meister decides which temporary workers stay"; Option B, "clear criteria, and you tell them at the shift meeting with the Meister". Numbers stay the same.

### Debrief

People who lose their jobs, and the colleagues who stay, react much less negatively when they see the process as fair (Brockner et al., 1994). Yet managers who feel responsible for a layoff tend to distance themselves from the people affected, exactly when presence matters most (Folger & Skarlicki, 1998). Option C is that distancing. Option D feels loyal, but a fight you will lose takes preparation time from the people you are fighting for.

**Reflection question:** If you had to deliver this news tomorrow, could you explain the criteria in two sentences?

**Try this on Monday:** Write down, now, which skills your area needs most in the next two years. That list is your criteria if the day comes, and a development plan if it doesn't.

## Chapters, flags, references, open questions

### Proposed chapters

All ten team-lead scenarios in one chapter capsize about 78% of random runs in a rough simulation (immediate and delayed effects, no callbacks). Two shorter chapters bring that to about 35%, and the "mostly option B" path stays afloat in both. Check this with the real engine before implementing (prompt 3, balance script).

| Chapter | Role | Scenarios | Energy | Random capsize (approx.) |
| --- | --- | --- | --- | --- |
| Year one, part 1: Reviews and results | New team lead | S26, S27, S28, S32 + floating S33 | 10 | 33% |
| Year one, part 2: People and HR cases | New team lead | S29, S30, S31, S34, S35 + floating S33 | 12 | 38% |
| Leader of leaders (existing) | Senior | + S36 | +2 | not simulated |

Shopfloor variants exist for S29, S30, S33 and S36. S26, S27, S31 and S32 are office-only for now; Meister versions are a later task. Callbacks to flags from Scenarios 4–10 only fire in career mode once these are separate chapters.

### New flags

| Flag | Set by | Read by |
| --- | --- | --- |
| `JANA_PASSED_OVER` | 26A | 30B, 31B |
| `RATED_ON_EVIDENCE` | 26B | 31C |
| `KPI_MASSAGED` | 27A | not yet |
| `SOFIA_SHIELDED` | 28A | not yet |
| `SOFIA_SIDELINED` | 28C | not yet |
| `TOMASZ_TRUSTS` | 29B | not yet |
| `CONFLICT_ADDRESSED` | 30B | not yet |
| `BROKEN_PROMISE` | 31A | not yet |
| `NIKOLA_CONFIRMED` | 32A | not yet |
| `KNEW_AND_STAYED_SILENT` | 33A | not yet |
| `SPOKE_UP_SAFE` | 33B | not yet |
| `SAM_CLOSED_UP` | 34A | not yet |
| `LOOKED_AWAY` | 35A | not yet |

Flags marked "not yet" are hooks for later callbacks. Drop any that no scenario reads by the time you implement, so the engine stays simple.

### New references

Written from memory, not looked up in this session. Check each one (authors, year, pages) before publishing, as v2 does with its "(verify)" items.

- Adams, J. S. (1965). Inequity in social exchange. In L. Berkowitz (Ed.), *Advances in Experimental Social Psychology* (Vol. 2, pp. 267–299). Academic Press.
- Brockner, J., Konovsky, M., Cooper-Schneider, R., Folger, R., Martin, C., & Bies, R. J. (1994). Interactive effects of procedural justice and outcome negativity on victims and survivors of job loss. *Academy of Management Journal, 37*(2), 397–409.
- Brohan, E., Henderson, C., Wheat, K., Malcolm, E., Clement, S., Barley, E. A., Slade, M., & Thornicroft, G. (2012). Systematic review of beliefs, behaviours and influencing factors associated with disclosure of a mental health problem in the workplace. *BMC Psychiatry, 12*, 11.
- Cortina, L. M., & Magley, V. J. (2003). Raising voice, risking retaliation: Events following interpersonal mistreatment in the workplace. *Journal of Occupational Health Psychology, 8*(4), 247–265.
- De Dreu, C. K. W., & Weingart, L. R. (2003). Task versus relationship conflict, team performance, and team member satisfaction: A meta-analysis. *Journal of Applied Psychology, 88*(4), 741–749.
- Folger, R., & Skarlicki, D. P. (1998). When tough times make tough bosses: Managerial distancing as a function of layoff blame. *Academy of Management Journal, 41*(1), 79–87.
- Green, S. G., & Mitchell, T. R. (1979). Attributional processes of leaders in leader–member interactions. *Organizational Behavior and Human Performance, 23*(3), 429–458.
- Greenberg, J. (1990). Employee theft as a reaction to underpayment inequity: The hidden cost of pay cuts. *Journal of Applied Psychology, 75*(5), 561–568.
- Grote, D. (2005). *Forced Ranking: Making Performance Management Work.* Harvard Business School Press.
- Harrison, D. A., & Martocchio, J. J. (1998). Time for absenteeism: A 20-year review of origins, offshoots, and outcomes. *Journal of Management, 24*(3), 305–350.
- Jehn, K. A. (1995). A multimethod examination of the benefits and detriments of intragroup conflict. *Administrative Science Quarterly, 40*(2), 256–282.
- Johns, G. (2010). Presenteeism in the workplace: A review and research agenda. *Journal of Organizational Behavior, 31*(4), 519–542.
- Locke, E. A., & Latham, G. P. (2002). Building a practically useful theory of goal setting and task motivation: A 35-year odyssey. *American Psychologist, 57*(9), 705–717.
- Manzoni, J.-F., & Barsoux, J.-L. (1998). The set-up-to-fail syndrome. *Harvard Business Review, 76*(2), 101–113.
- Ordóñez, L. D., Schweitzer, M. E., Galinsky, A. D., & Bazerman, M. H. (2009). Goals gone wild: The systematic side effects of overprescribing goal setting. *Academy of Management Perspectives, 23*(1), 6–16.
- Ragins, B. R. (2008). Disclosure disconnects: Antecedents and consequences of disclosing invisible stigmas across life domains. *Academy of Management Review, 33*(1), 194–215.
- Scullen, S. E., Bergey, P. K., & Aiman-Smith, L. (2005). Forced distribution rating systems and the improvement of workforce potential: A baseline simulation. *Personnel Psychology, 58*(1), 1–32.
- Staw, B. M. (1976). Knee-deep in the big muddy: A study of escalating commitment to a chosen course of action. *Organizational Behavior and Human Performance, 16*(1), 27–44.
- Treviño, L. K. (1992). The social effects of punishment in organizations: A justice perspective. *Academy of Management Review, 17*(4), 647–676.

Already in v2 and reused here: Colquitt (2001), Edmondson (1999), Kluger & DeNisi (1996).

### Open questions to check with HR (Škoda and German plants)

- [ ] **One HR read-through:** check that nothing in S26–S36 contradicts Škoda's or the German plants' guidelines. The scenarios state no legal rules, so this is a consistency check, not a legal review.
- [ ] **S26:** whether Škoda uses a forced or recommended rating distribution. If not, reframe the curve as splitting a fixed bonus budget; the dilemma stays the same.
- [ ] Approve the two proposed fields (Reflection question, Try this on Monday) before they go into `lib/types.ts`.
