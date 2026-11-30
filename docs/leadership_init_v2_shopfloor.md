# Leadership INIT — Shopfloor Extension (v2)

*Companion file to **leadership_init_v2.md**. It uses the same game system (three metrics, Energy, flags, delayed consequences, no free lunch) and continues the scenario numbering at 17. The setting is the final assembly hall of **Nordwerk Automotive**, which builds the Kestrel electric SUV.*

---

## 0. Implementation Notes (for both files)

### 0.1 Role matrix
The AI maps a job description onto two axes: **authority level** and **work environment**.

| Authority \ Environment | Office & Hybrid | Production & Shopfloor |
|---|---|---|
| **1. No formal authority** | Project Manager — Scenarios 1–3 | Team Coordinator (*Teamsprecher*) — Scenarios 17–19 |
| **2. First disciplinary role** | Team Lead — Scenarios 4–10 | Shift Lead (*Meister*) — Scenarios 20–24 |
| **3. Leading leaders** | Senior Manager — Scenarios 11–14 | Senior Manager — Scenarios 12, 13, 14, 25 |
| **All levels (floating)** | Scenarios 15–16 | Scenarios 15–16 |

Scenario 11 (design sketch) is specific to the office path and is replaced by Scenario 25 on the shopfloor path.

> **Verify on day 1:** Shopfloor titles differ by plant and country. In German plants the chain is often worker → *Teamsprecher* → *Teamleiter/Gruppenleiter* → *Meister*. Which titles Škoda uses (Czech *mistr* and others) has **not** been verified. Check with HR before showing the game to production staff.

### 0.2 Chapters and Energy
| Chapter | Scenarios | Energy |
|---|---|---|
| Teamsprecher | 17–19 | 6 |
| Meister | 20–24 | 10 |
| Senior Manager (shopfloor path) | 12, 13, 14, 25 | 8 |
| Floating scenario inserted | 15 or 16 | +2 each |

Rule as in the main file: chapter Energy = 2 × number of scenarios. At Energy 0, only options costing 0 are available.

### 0.3 Metrics
`Team`, `Standing`, `Result` on 0–10, starting at 5. If any of them reaches 0 the boat capsizes. Deltas range from −3 to +2. `Energy` is a separate per-chapter budget.

### 0.4 Delayed effects
Lines marked `Delayed (…)` are applied **at the start of the next scenario** and shown to the player as a short "Consequence" card. If the scenario is the last one in its chapter, the effect is applied at chapter end. This rule applies to the delayed effects in the main file as well.

### 0.5 Flags
Flags persist across chapters within one playthrough. If a scenario's callback refers to a flag that was never set, for example because the player skipped that chapter, the option keeps its base values. Office characters who appear in 12 and 13 (Hannah, Leo) can be renamed for the shopfloor path without changing any values.

### 0.6 Rule check
Every option lowers at least one of Team, Standing or Result, counting immediate and delayed effects. There is no option without a cost.

---

## 1. Shopfloor Scientific Foundation

*Paraphrases, not direct quotes. Verify page numbers for academic use. Items marked **(verify)** need a bibliographic check. Sources shared with the main file (Hill; Charan et al.; Edmondson; Colquitt; Raven; Scott) are listed there and repeated in the references below for completeness.*

### 1.1 Safety climate
- **Sources:** Zohar (1980; 2000); Zohar & Luria (2005). *Type: peer-reviewed.*
- **Core idea:** Workers build a shared perception of how much safety really counts, and they infer it mostly from how their direct supervisor acts when safety and production conflict, not from rules or posters. Zohar (2000) linked group-level safety climate to the rate of minor injuries in manufacturing work groups. Zohar & Luria (2005) showed that the priorities set by the organisation's leadership feed into the climate at group level.
- **Correction to the first draft:** The first draft cited "Safety climate in industrial organizations" as Zohar (2000). That title is the 1980 paper.
- **Used in:** 17, 21, 25.

### 1.2 Underreporting
- **Sources:** Probst, Brubaker & Barsotti (2008); Probst & Estrada (2010) (verify DOI). *Type: peer-reviewed.*
- **Core idea:** Many workplace injuries never reach official records, and underreporting is markedly higher where the safety climate is poor. Supervisors' enforcement of safety practices and a climate where people can speak up reduce it.
- **Design inference (not a finding of these studies):** A streak board that celebrates the absence of reports creates social pressure not to report.
- **Correction to the first draft:** The first draft attributed the backfiring of accident-free-day boards to Zohar. That claim is not his. The underreporting research is by Probst and colleagues.
- **Used in:** 21.

### 1.3 Andon, problem-stopping and continuous improvement
- **Source:** Liker (2004). *Type: practitioner book on the Toyota Production System.*
- **Core idea:** In the Toyota system, stopping to fix a problem is expected behaviour, not an incident. An andon pull calls the team leader, who usually has until a fixed point in the cycle to resolve the problem before the line actually stops. Improvement (*kaizen*/KVP) is built from small, data-based proposals coming from the line itself.
- **Used in:** 19, 20.

### 1.4 Psychological safety
- **Source:** Edmondson (1999; 2018). See main file, 1.9.
- **Used in:** 20, 21.

### 1.5 Organizational justice
- **Source:** Colquitt (2001). See main file, 1.11. Shopfloor allocations such as station rotation, overtime and Saturday shifts are visible to everyone, which makes procedural and informational fairness especially important.
- **Used in:** 18, 22.

### 1.6 Influence without authority
- **Sources:** French & Raven (1959); Raven (1965). See main file, 1.6.
- **Used in:** 17, 19.

### 1.7 Transition and credibility
- **Sources:** Hill (2003); Charan, Drotter & Noel (2011); Scott (2017). See main file, 1.1, 1.2 and 1.13.
- **Used in:** 23, 24.

### 1.8 Legal duty to report hazards
In Germany, employees must report immediate significant hazards to the employer (§ 16 ArbSchG). Czech labour law contains comparable duties for employees **(verify the exact provision)**. Plant rules may go further. Bypassing a safety device is treated as a serious violation in many plants. Check Škoda's internal rules before finalising Scenario 17.

---

# Part 1: Teamsprecher — No Formal Authority

*Chapter Energy: 6*

---

## Scenario 17: The Bypassed Interlock
- **Matrix:** No formal authority × Shopfloor
- **Competency:** Peer influence on safety without formal power.
- **Anchors:** Zohar (1980; 2000); French & Raven (1959); see 1.8 on reporting duties.

### Characters
- **You:** Teamsprecher in a group of 10 operators. No disciplinary authority.
- **Petr:** 15 years on the line, fast, liked by everyone.

### Situation
A conveyor fault has put your section four minutes behind takt. You see Petr wedging the two-hand safety control on a clinch press so he can operate it with one hand. It saves him three seconds per cycle. Nobody says anything. Everyone wants to make the shift target.

### Options
**A — Let it go this once**
`Immediately: Team +1 · Standing 0 · Result +1 · Energy 0`
`Delayed (next week): Standing −2 · Result −1`
*Outcome:* The target is met. Two younger operators copy the trick. A week later one of them bruises a hand, and the investigation finds that the bypass was common knowledge.
*Sets flag:* `SHORTCUT_NORM`

**B — Report Petr to the Meister without talking to him first**
`Team −3 · Standing +2 · Result 0 · Energy 1`
*Outcome:* The Meister intervenes immediately. On the line you are now "the snitch", and people stop telling you about problems.

**C — Talk to Petr, peer to peer, and leave it there**
*"Petr, take the wedge out. We're not risking a hand for four minutes. I'll tell the Meister the conveyor put us behind."*
`Immediately: Team +2 · Standing 0 · Result −1 · Energy 2`
`Delayed (safety audit): Standing −1`
*Outcome:* Petr grumbles and removes the wedge. At the next safety audit it comes out that a bypass happened and you knew about it without reporting it.

**D — Talk to Petr *and* report the hazard**
Get Petr to remove the wedge. Then tell the Meister that the press control can be bypassed and that time pressure from the conveyor fault is driving it, without making it about Petr personally.
`Team −1 · Standing +1 · Result −1 · Energy 3`
*Outcome:* Maintenance adds a tamper check to the press. Some colleagues still feel you went upstairs.

### Debrief
Safety climate is defined by what is tolerated under time pressure (Zohar, 2000). As Teamsprecher you are not the supervisor, but you are the most visible person on the line. Option C feels like the best peer-leadership answer, but a hazard like this usually has to be reported (see 1.8). Option D is what the rules require, and it is the most expensive one socially.

---

## Scenario 18: The Broken Rotation
- **Matrix:** No formal authority × Shopfloor
- **Competency:** Fairness among peers, moderating group norms.
- **Anchors:** Colquitt (2001).

### Characters
- **You:** Teamsprecher.
- **Zdeněk:** 20 years in the plant, informal leader of the group.
- **The group (9 operators):** Increasingly frustrated, especially the younger ones.

### Situation
Your group has an official two-hour station rotation to prevent repetitive strain. For a month, Zdeněk has taken the easy inspection station at the start of every shift and stayed there all day. Two younger operators take you aside at break: *"Why are we doing the overhead torque gun for four hours straight while Zdeněk sits at inspection?"*

### Options
**A — Leave it, seniority counts**
`Team −2 · Standing 0 · Result 0 · Energy 0`
`Delayed (next month): Result −1`
*Outcome:* The rotation quietly collapses. Two skilled operators ask for a transfer to another line.

**B — Call it out at the next team talk**
Say in front of the group that Zdeněk has to rotate like everyone else.
`Team −1 · Standing +1 · Result −1 · Energy 1`
*Outcome:* The Meister notices that you enforce the rules. Zdeněk feels humiliated and half of the veterans side with him.

**C — Private talk first, then a visible rotation board for everyone**
Ask Zdeněk privately whether there is a physical reason. If there is, route it officially through occupational health. Then put a rotation board on the wall that applies to everyone, yourself included.
`Team +1 · Standing −1 · Result 0 · Energy 3`
*Outcome:* Zdeněk keeps his dignity: he either rotates or gets an official exemption. He tells the Meister that the new Teamsprecher "is making trouble", and the veterans grumble for weeks.

**D — Hand it to the Meister**
`Team −1 · Standing −1 · Result +1 · Energy 0`
*Outcome:* The Meister restores the rotation by instruction. He also tells you this was your job.

### Debrief
Where allocations are visible to everyone, informal exceptions undermine the group's sense of fairness (Colquitt, 2001). A transparent rule that applies to everyone takes the personal conflict out of enforcing it. Rotation also protects health, which makes it more than a matter of comfort.

---

## Scenario 19: The Messenger Trap
- **Matrix:** No formal authority × Shopfloor
- **Competency:** Bridging the team and management, role clarity.
- **Anchors:** Raven (1965); Liker (2004); Hill (2003).

### Characters
- **You:** Teamsprecher.
- **Your group:** Angry about a new parts rack.
- **Radka:** Meister. Under pressure from plant management to keep output stable.

### Situation
Logistics has placed a new parts rack two metres too far from station 4. At break the group corners you: *"You're our Teamsprecher. Go tell Radka this layout is rubbish, and that we won't make takt until logistics moves it back!"*

### Options
**A — Deliver the ultimatum word for word**
`Team +1 · Standing −2 · Result −1 · Energy 0`
*Outcome:* Radka feels ambushed and refuses. The group sees you as loyal, but you achieved nothing.
*Sets flag:* `RADKA_WARY`

**B — Side with management**
Tell the group that logistics approved the layout and they'll have to live with it.
`Immediately: Team −3 · Standing +1 · Result 0 · Energy 0`
`Delayed (next week): Result −1`
*Outcome:* The group feels betrayed and stops seeing you as their representative. The slowdown happens anyway.

**C — Turn the anger into data**
Time the extra walking with the group (about four seconds per cycle) and take Radka a short KVP proposal with the takt and ergonomic impact.
`Immediately: Team −1 · Standing +2 · Result +1 · Energy 3`
`Delayed (rack moved, day 3): Team +2`
*Outcome:* The group wanted action today, not a stopwatch. Three days later the rack is moved, and the group sees what the data achieved.
*Sets flag:* `RADKA_TRUSTS`

**D — Bring Radka to the line**
Ask Radka to come to station 4 during break and see the problem herself.
`Team +1 · Standing −1 · Result +1 · Energy 2`
*Outcome:* She sees the problem immediately and calls logistics. She doesn't like being summoned in front of the group.

### Debrief
A Teamsprecher is neither a union speaker nor management's mouthpiece. Facts and data are a source of influence that doesn't require authority (Raven, 1965), and small, measured improvement proposals are how the line is supposed to improve (Liker, 2004). Data takes time, though, and the group pays for that time first.

---

# Part 2: Meister — First Disciplinary Role

*Chapter Energy: 10*

---

## Scenario 20: The Andon Pull Before Shift End
- **Matrix:** First disciplinary role × Shopfloor
- **Competency:** Psychological safety under time pressure, quality vs. output.
- **Anchors:** Edmondson (1999; 2018); Liker (2004).

### Characters
- **You:** Meister, 45 operators in four groups.
- **Filip:** Operator at final trim, relatively new, conscientious.
- **Radka:** Now production manager and your boss (callback to Scenario 19).

### Situation
Twenty minutes before the end of the late shift. You are already 12 vehicles behind because of a supplier delay. The andon at final trim lights up: Filip has pulled it. The line will stop at the next fixed position unless the problem is resolved. You see a slight trim misalignment. It might pass, or it might cause expensive rework downstream.

### Options
**A — Snap at Filip and restart**
*"We're 12 cars down. Don't pull it for something this small!"*
`Immediately: Team −3 · Standing +1 · Result +1 · Energy 0`
`Delayed (3 days later): Result −2`
*Outcome:* You recover four cars tonight. Everyone watching has learned not to pull the andon. Three days later a batch of defects reaches final inspection.
*Sets flag:* `ANDON_FEAR`

**B — Thank Filip and contain the problem**
Thank him openly, check with Quality whether it's a one-off or a drifting fixture, log the stop and restart once the cause is contained.
`Team +2 · Standing −1 · Result −1 · Energy 2`
*Outcome:* The shift misses its target by two more vehicles, and the production manager calls. You have stopped a recurring defect, and the whole shift has seen that "quality first" is real.

**C — Fix it yourself without logging**
Push the trim part into place yourself and restart without informing Quality.
`Immediately: Team −1 · Standing +1 · Result +1 · Energy 1`
`Delayed (night shift): Result −1`
*Outcome:* The line runs. The fixture is still misaligned, and the night shift has the same problem.

**D — Let it run with a hold tag**
Thank Filip, tag the vehicle for rework, log the stop and have Quality look at the fixture in the morning.
`Team +1 · Standing 0 · Result −1 · Energy 1`
*Outcome:* The line keeps moving and the case is documented. Rework downstream costs money, and the fixture keeps drifting until morning.

### Callbacks
- `RADKA_TRUSTS` (19C): Radka backs your decision. Option B: `Standing 0` instead of −1.

### Debrief
In the Toyota logic, stopping to fix a problem is expected, not a disruption (Liker, 2004). How a Meister reacts in those first 30 seconds teaches 45 people whether speaking up is safe (Edmondson, 2018). Option D is the pragmatic middle path that many experienced Meister actually choose. It protects Filip but leaves the cause open until morning.

---

## Scenario 21: The Accident-Free Board
- **Matrix:** First disciplinary role × Shopfloor
- **Competency:** Leading indicators vs. display metrics, safety climate.
- **Anchors:** Zohar (2000); Probst, Brubaker & Barsotti (2008); Probst & Estrada (2010); Edmondson (2018).

### Characters
- **You:** Meister.
- **Your shift:** Proud of the board at the hall entrance: **"187 days without a lost-time accident."**
- **Ondřej:** Forklift driver, just had a near-miss.

### Situation
At break you overhear Ondřej telling a colleague that he nearly slid into a parts rack in bay 3 on hydraulic oil. When you ask why he didn't file a near-miss report, he shrugs: *"Nobody files those anymore. If bay 3 gets attention, there's an audit, and someone ruins our 187 days."*

### Options
**A — Protect the streak, fix it quietly**
Spread absorbent on the oil yourself and skip the report.
`Immediately: Team 0 · Standing +1 · Result 0 · Energy 1`
`Delayed (2 weeks later): Team −2 · Standing −2`
*Outcome:* The board stays green until the leaking hydraulic line bursts two weeks later and someone is injured. The investigation finds the near-miss was known.

**B — Lecture on mandatory reporting**
Announce disciplinary consequences for anyone who fails to report a near-miss.
`Team −2 · Standing +1 · Result 0 · Energy 1`
*Outcome:* Management sees you acting. On the shift, fear goes up and reporting goes down.

**C — Log it with Ondřej and thank him publicly**
File the report together, have maintenance fix the leak, and at the next shift meeting thank Ondřej for speaking up. Explain that near-miss reports protect the streak rather than threaten it.
`Team +2 · Standing −1 · Result −1 · Energy 3`
*Outcome:* Near-miss reports triple in a month, and you remove three real hazards. In the meantime your area suddenly looks worse in the plant statistics, the safety officer asks why, and the repair costs downtime.

### Callbacks
- `SHORTCUT_NORM` (17A): The shift has learned that shortcuts are tolerated. `Team −1` on every option.

### Debrief
Underreporting is markedly higher where the safety climate is poor (Probst, Brubaker & Barsotti, 2008), and supervisors shape that climate through what they reward (Zohar, 2000). A board that celebrates the absence of reports pushes in exactly that direction. Option C changes the incentive, but in the short term it makes your numbers look worse.

---

## Scenario 22: The Saturday Shift
- **Matrix:** First disciplinary role × Shopfloor
- **Competency:** Procedural fairness, co-determination.
- **Anchors:** Colquitt (2001).

### Characters
- **You:** Meister.
- **Plant management:** Has ordered an extra Saturday morning shift to recover backlog.
- **Works council / union representative:** Watches overtime distribution closely.

### Situation
On Wednesday afternoon you learn you need 15 operators for Saturday, and the roster has to be posted by tomorrow. Your 15 fastest operators always deliver, but they have already worked two Saturdays this month. The union representative stops by: *"Make sure this is done by the book. People are already talking about unequal overtime."*

> **Verify:** Overtime allocation may be governed by collective agreements or works agreements, which would limit the Meister's freedom. Check how this works at Škoda.

### Options
**A — The same 15 again**
`Team −2 · Standing −1 · Result +2 · Energy 0`
*Outcome:* Saturday output is excellent. Your best people are tired, others complain they were denied overtime pay, and the union files a grievance.

**B — First come, first served**
Put up a blank sign-up sheet and take the first 15 names.
`Team +1 · Standing 0 · Result −2 · Energy 1`
*Outcome:* Two critical stations have no trained operator on Saturday, and the line stalls. The late shift complains that they never saw the sheet.

**C — Transparent criteria, agreed with the union**
Check the overtime log, open a 24-hour volunteer window weighted towards those with fewer Saturdays, make sure every critical station is covered, and share the criteria with the union representative before posting.
`Team +1 · Standing +1 · Result −1 · Energy 3`
*Outcome:* The roster is accepted, and the union backs you when one operator complains. Two less experienced operators on critical stations mean Saturday output is lower than with the A-team.

### Callbacks
- `RADKA_WARY` (19A): Radka questions the lower Saturday output. Option C: `Standing 0` instead of +1.

### Debrief
Where overtime means money and visibility, the process decides whether a roster is accepted (Colquitt, 2001). People accept not being picked if the rules are transparent, consistent and agreed with their representatives. The price is output, and Energy.

---

## Scenario 23: Bypassing the Teamsprecher
- **Matrix:** First disciplinary role × Shopfloor
- **Competency:** Respecting the leadership layer below you.
- **Anchors:** Charan, Drotter & Noel (2011).

### Characters
- **You:** Meister.
- **Eva:** New Teamsprecher on line B, promoted four weeks ago.
- **Karel:** Operator on line B, used to bringing everything straight to you.

### Situation
For the third time this week, Karel walks past Eva to your desk and asks you to approve a station swap and get a missing parts bin delivered. Ten metres away, Eva is watching.

### Options
**A — Handle it yourself**
Approve the swap and radio logistics yourself.
`Immediately: Team −1 · Standing 0 · Result +1 · Energy 0`
`Delayed (two weeks): Result −1`
*Outcome:* Done in 30 seconds. The line has learned that Eva doesn't count, and two weeks later your desk is buried in small requests.
*Sets flag:* `EVA_SIDELINED`

**B — Send Karel away curtly**
*"Don't bring me this. Go to Eva!"*
`Team −2 · Standing 0 · Result −1 · Energy 0`
*Outcome:* Karel feels brushed off and resents both you and Eva.

**C — Walk over to Eva together**
*"Good that you spotted the bin, Karel. Eva coordinates line B, so let's go to her together."*
`Team +1 · Standing 0 · Result −1 · Energy 2`
*Outcome:* Eva's role on the line is visibly strengthened. Meanwhile the missing bin takes another 20 minutes, and the line runs short.
*Sets flag:* `EVA_EMPOWERED`

### Debrief
A Meister who does the Teamsprecher's job weakens both layers (Charan, Drotter & Noel, 2011). Redirecting costs time at the moment it happens. Doing it yourself costs much more over the following weeks.

---

## Scenario 24: The Young Meister and the Veteran
- **Matrix:** First disciplinary role × Shopfloor
- **Competency:** Earning credibility beyond title and age, handling a passed-over rival.
- **Anchors:** Hill (2003); Scott (2017). Shopfloor counterpart to Scenario 6.

### Characters
- **You:** Newly appointed Meister, 29, strong technical background.
- **Josef:** 30 years in the plant. Applied for your job and didn't get it. Recognises every machine by its sound and has great informal authority.

### Situation
Since you took over two weeks ago, Josef has done exactly what he's told and not a bit more. He no longer shares his troubleshooting tips, and within earshot of younger operators he mutters: *"Let's see how the textbook works when the press jams."*

### Options
**A — Pull rank**
On the floor, remind Josef that you are the Meister now and expect full cooperation.
`Immediately: Team −2 · Standing +1 · Result −1 · Energy 0`
`Delayed (next weeks): Result −1`
*Outcome:* Radka sees you assert yourself. Josef switches to work-to-rule, and the veterans close ranks behind him.

**B — Let Josef run things**
Let Josef run the line informally while you do paperwork.
`Team +1 · Standing −2 · Result +1 · Energy 0`
*Outcome:* The line runs well, and the veterans are content. Everyone, including your boss, can see who is really in charge.

**C — One-on-one: respect his craft, set a clear line**
Invite Josef for coffee away from the line. *"You wanted this job, and you know these machines better than I do. I'd like your help with our changeover times. And when you undermine me in front of the young ones, it hurts the whole shift. How do we make this work?"*
`Team +1 · Standing 0 · Result −1 · Energy 3`
*Outcome:* Josef is surprised. He doesn't become your friend overnight, but the remarks stop. For a few weeks, changeover problems continue until he starts sharing what he knows.

### Callbacks
- `EVA_EMPOWERED` (23C): Eva backs you openly in front of her group. Option C: `Team +2` instead of +1.
- `EVA_SIDELINED` (23A): The line already sees you as someone who sidelines people. `Team −1` on every option.

### Debrief
On the shopfloor, a title is worth even less than in the office compared with earned credibility (Hill, 2003). Real respect for the veteran's craft, combined with a clear, direct boundary (Scott, 2017), is the approach the literature favours. It takes weeks to pay off.

---

# Part 3: Senior Manager — Shopfloor Path

*Played together with Scenarios 12, 13 and 14 from the main file. Chapter Energy: 8.*

---

## Scenario 25: The Guard or the Target
- **Matrix:** Leading leaders × Shopfloor
- **Competency:** Enterprise trade-offs between safety and output.
- **Anchors:** Zohar & Luria (2005); Zohar (2000).

### Characters
- **You:** Production manager for final assembly, four Meister report to you.
- **Josef:** Now Meister in the press area (callback to Scenario 24).
- **The plant director:** Measures you by the Kestrel ramp-up curve.

### Situation
You have one investment budget left this year. Josef asks for an automatic guard on the clinch press after several near-misses; it would make the interlock impossible to bypass. The plant director wants a fixture upgrade on the bottleneck station that would add two vehicles per hour, exactly what the ramp-up target needs. The budget covers only one of them.

### Options
**A — Fund the fixture**
`Team −2 · Standing +2 · Result +1 · Energy 0`
*Outcome:* The ramp-up curve looks good. Josef and the press crew conclude that output counts more than their hands.

**B — Fund the guard**
`Team +2 · Standing −2 · Result −1 · Energy 1`
*Outcome:* The press area feels taken seriously. The plant director makes it clear at the next review that the ramp-up target is still yours.

**C — Fund the fixture, get the guard paid from the safety budget**
Build a case with the safety officer and the works council so the guard is funded from the plant's safety budget.
`Team +1 · Standing −1 · Result +1 · Energy 3`
*Outcome:* After six weeks both are approved. The plant director is irritated that you brought the works council in, and the press runs without the guard in the meantime.

### Callbacks
- `SHORTCUT_NORM` (17A): The bypass habit is still alive in the press area. Option A additionally: `Delayed (next month): Standing −2 · Result −2` (a hand injury and a line stop during the investigation).

### Debrief
The priorities that senior leaders set shape the safety climate in every group below them (Zohar & Luria, 2005). A guard that makes the shortcut impossible fixes at system level what Scenario 17 asked a Teamsprecher to fix with courage. The other side of the trade-off is just as real: the ramp-up target and your standing with the plant director.

---

# Appendix A: Shopfloor Flags

| Flag | Set in | Affects |
|---|---|---|
| `SHORTCUT_NORM` | 17A | 21, 25 |
| `RADKA_WARY` | 19A | 22 |
| `RADKA_TRUSTS` | 19C | 20 |
| `ANDON_FEAR` | 20A | — (reserved for later scenarios) |
| `EVA_SIDELINED` | 23A | 24 |
| `EVA_EMPOWERED` | 23C | 24 |

# Appendix B: Changes from the Shopfloor First Draft

1. Converted to the v2 system: three metrics (Team, Standing, Result), Energy costs, flags and delayed effects.
2. **No free lunch.** In the first draft, 6 of 8 scenarios had an option that raised every metric. Now every option costs something.
3. **Quotes removed:** "adapted" quotes replaced by paraphrases with references.
4. **Sources corrected:** Zohar 1980 vs. 2000 titles; the underreporting argument now cites Probst et al. instead of Zohar; Zohar & Luria (2005) and Liker (2004) added.
5. **Characters renamed** to avoid collisions with the main file: Marek → Zdeněk, Jana → Radka, Tomas → Ondřej, Lukas → Filip.
6. **Recurring characters:** Radka (19 → 20, 22), Eva (23 → 24), Josef (24 → 25).
7. **Realism fixes:** Scenario 17 now reflects the duty to report hazards and adds option D. Scenario 20 describes the andon pull as stopping at a fixed position and adds a hold-tag option. Scenario 22 notes that collective agreements may apply.
8. **New Scenario 25** so that the Senior Manager level also has a shopfloor scenario. On the shopfloor path it replaces Scenario 11.
9. Škoda-specific titles are marked as unverified.

---

# References (APA 7)

Colquitt, J. A. (2001). On the dimensionality of organizational justice: A construct validation of a measure. *Journal of Applied Psychology, 86*(3), 386–400. https://doi.org/10.1037/0021-9010.86.3.386

Charan, R., Drotter, S., & Noel, J. (2011). *The leadership pipeline: How to build the leadership powered company* (2nd ed.). Jossey-Bass.

Edmondson, A. C. (1999). Psychological safety and learning behavior in work teams. *Administrative Science Quarterly, 44*(2), 350–383. https://doi.org/10.2307/2666999

Edmondson, A. C. (2018). *The fearless organization: Creating psychological safety in the workplace for learning, innovation, and growth*. Wiley.

French, J. R. P., Jr., & Raven, B. (1959). The bases of social power. In D. Cartwright (Ed.), *Studies in social power* (pp. 150–167). University of Michigan, Institute for Social Research.

Hill, L. A. (2003). *Becoming a manager: How new managers master the challenges of leadership* (2nd ed.). Harvard Business School Press. (Original work published 1992)

Liker, J. K. (2004). *The Toyota way: 14 management principles from the world's greatest manufacturer*. McGraw-Hill.

Probst, T. M., Brubaker, T. L., & Barsotti, A. (2008). Organizational injury rate underreporting: The moderating effect of organizational safety climate. *Journal of Applied Psychology, 93*(5), 1147–1154. https://doi.org/10.1037/0021-9010.93.5.1147

Probst, T. M., & Estrada, A. X. (2010). Accident under-reporting among employees: Testing the moderating influence of psychological safety climate and supervisor enforcement of safety practices. *Accident Analysis & Prevention, 42*(5), 1438–1444. **(verify DOI)**

Raven, B. H. (1965). Social influence and power. In I. D. Steiner & M. Fishbein (Eds.), *Current studies in social psychology* (pp. 371–382). Holt, Rinehart & Winston. **(verify page range)**

Scott, K. (2017). *Radical candor: Be a kick-ass boss without losing your humanity*. St. Martin's Press.

Zohar, D. (1980). Safety climate in industrial organizations: Theoretical and applied implications. *Journal of Applied Psychology, 65*(1), 96–102. https://doi.org/10.1037/0021-9010.65.1.96

Zohar, D. (2000). A group-level model of safety climate: Testing the effect of group climate on microaccidents in manufacturing jobs. *Journal of Applied Psychology, 85*(4), 587–596. https://doi.org/10.1037/0021-9010.85.4.587

Zohar, D., & Luria, G. (2005). A multilevel model of safety climate: Cross-level relationships between organization and group-level climates. *Journal of Applied Psychology, 90*(4), 616–628. https://doi.org/10.1037/0021-9010.90.4.616
