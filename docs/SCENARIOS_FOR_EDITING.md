# Boot & Wasser – scenario texts for editing

All texts and answer options exactly as the game shows them today (English base version). Edit freely: rewrite the situation texts, the options and the "what you didn't see" lines, or add new scenarios with the template at the end. Send the file back (or push it) and I'll put it into the game and translate it into Czech and German.

**How the game works, in short**
- Four values, each 0–10, all start at 5: **Trust** (does the water carry the boat?), **Respect** (is the role granted to you?), **Result** (does the team deliver?) and a **role value** that depends on the role (Influence / Fairness / Pipeline).
- Each scenario has 3 decisions: week 1, week 3, week 6. Each option has *immediate* effects (shown right away) and can have a *hidden* effect that arrives in a later week with a short "What you didn't see" line.
- If Trust or Respect falls to 2 or below, the boat capsizes and the scenario ends.
- An option can set a *flag* (e.g. `escalated`). A later week can show a different situation text depending on that flag.
- `{domain}` is replaced by the department, e.g. "exterior design".

**Tips for clearer context** (where the current texts are thin)
- Say what is at stake for whom: deadline, money, reputation, relationships.
- Give each person one concrete motive (what do they want, what do they fear?).
- Keep the situation to 2–4 sentences, so it still fits on screen.
- Options should all be defensible; avoid one obviously right answer.
- Keep the numbers small (±1 to ±3) so a single choice rarely capsizes the boat on its own.

---

## The VR Review  ·  role: Project lead without formal authority  ·  role value: Influence

**Setup (shown before week 1):** You lead a project that moves design reviews in {domain} from physical models to VR. You have formal authority over no one. Involved: Hana (head of model making; her budget depends on physical models), Tomáš (engineering lead), Lukas (controlling), and a director as sponsor.

**People:**
- **Hana**: Head of model making – Her budget depends on physical models.
- **Tomáš**: Engineering lead
- **Lukas**: Controlling
- **Director**: Project sponsor

### Week 1 – Hana blocks the first VR review

**Situation:** Hana blocks the first VR review.

| Option | Answer text | Immediately | Hidden effect (week: values) | "What you didn't see" line | Sets flag |
| --- | --- | --- | --- | --- | --- |
| A | Escalate to the sponsor | Respect +1, Result +2 | Week 3: Trust −1, Influence −3 | Hana took the escalation personally. Among the other leads, word spread that you go over people's heads. | `escalated` |
| B | Ask Hana what she stands to lose, and design a hybrid review that her team helps build | Result −1 | Week 3: Trust +1, Influence +2 | Hana told her team the hybrid review was partly their design. They started defending it in other meetings. | `understood` |
| C | Present pilot data on time and cost savings | Respect +1, Result +1 | Week 3: Influence +1 | Your pilot numbers travelled beyond the meeting. A few people now cite them when VR comes up. | `data` |
| D | Wait and look for a better moment | Result −1 | Week 3: Respect −1 | People noticed the first review simply didn't happen. Some now wonder who is actually driving the project. | – |

### Week 3 – The next review

**Situation:** Tomáš wants VR for his tolerance review. Hana remains skeptical.

**Situation instead, if flag `escalated` is set:** Hana goes along formally; her team suddenly reports problems with the headsets. Tomáš asks, half-jokingly, whether you'd go to the director about him too.

**Situation instead, if flag `understood` is set:** Hana offers to co-moderate the next review. In return, she wants a budget line of her own for her team.

| Option | Answer text | Immediately | Hidden effect (week: values) | "What you didn't see" line | Sets flag |
| --- | --- | --- | --- | --- | --- |
| A | Take Hana's budget question to Lukas, together with her | Influence +1 | Week 6: Result +2 | Lukas found a budget line for Hana's team. Model making now supplies the hybrid reviews instead of competing with them. | – |
| B | Carry on with Tomáš only and show a quick win | Result +2 | Week 6: Trust −1, Influence −1 | Hana's team heard about the quick win second-hand. They now see VR as Tomáš's project, not a shared one. | – |
| C | Ask the sponsor to mandate VR for all reviews | Respect +1, Result +2 | Week 6: Trust −2, Influence −2 | The mandate is followed to the letter and no further. The leads stopped bringing you problems early. | – |

### Week 6 – Quarterly review with the director

**Situation:** Quarterly review with the director.

| Option | Answer text | Immediately | Hidden effect (week: values) | "What you didn't see" line | Sets flag |
| --- | --- | --- | --- | --- | --- |
| A | Present it as your own success | Respect +1, Influence −1 | – | – | – |
| B | Present together with Hana and Tomáš | Trust +1, Influence +2 | – | – | – |
| C | Let Hana present the hybrid part | Respect −1, Influence +2 | – | – | – |

### Debrief

- **What research says:** Lateral leadership rests on understanding, power and trust (Kühl, 2017). New managers depend precisely on people over whom they have no formal authority (Hill, 2007).
- **Sources:** Kühl, S. (2017). Laterales Führen. Springer VS. https://doi.org/10.1007/978-3-658-13429-7; Hill, L. A. (2007). Becoming the boss. Harvard Business Review, 85(1), 48–56.
- **Counter-perspective:** Escalating to the sponsor is not always wrong: when a deadline is fixed and talks have stalled, a clear decision from above can end a long stalemate. The cost is that influence spent this way has to be rebuilt later, person by person.
- **Question for you:** Whose "local rationality" in your own project have you not yet understood?
- **Group Essential:** Bridge builder, not gatekeeper

---

## Lunch with Marek  ·  role: New team lead  ·  role value: Fairness

**Setup (shown before week 1):** As of today you are team lead in {domain}. Yesterday you were still a colleague. Marek has been your friend on the team for years. Jana is quiet, but delivers the best results.

**People:**
- **Marek**: Team member – Your friend on the team for years.
- **Jana**: Team member – Quiet, but delivers the best results.
- **Other team leads**: Your new peers
- **Your boss**: Your manager

### Week 1 – Lunch at noon

**Situation:** At 12 o'clock Marek is standing at your desk: "The usual?" At the same time, the other team leads invite you to join them.

| Option | Answer text | Immediately | Hidden effect (week: values) | "What you didn't see" line | Sets flag |
| --- | --- | --- | --- | --- | --- |
| A | Go with Marek as usual (let the roles overlap) | Trust +1 | Week 3: Respect −1, Fairness −2 | The team noticed you still have lunch with Marek every day. Some started wondering whether he gets an inside track. | `overlap` |
| B | Go with the team leads; tell Marek openly why, and arrange lunch with him on Friday (keep the spheres separate) | Trust −1, Respect +1 | Week 3: Fairness +1 | Marek told a colleague you had been straight with him. The team read it as a sign you would treat everyone the same. | `divide` |
| C | Invite the whole team to lunch | Trust +1 | Week 3: Fairness +1 | The shared lunch became a small habit. Nobody on the team feels like an outsider to your old friendships. | `team` |
| D | Avoid Marek and eat at your desk (end the friendship) | Trust −2 | Week 3: Respect −1 | Marek felt dropped without a word. The team concluded the promotion has changed you, and is holding back. | `withdraw` |

### Week 3 – A missed deadline

**Situation:** Marek misses a deadline for the second time; the customer escalates.

**Situation instead, if flag `overlap` is set:** Marek misses a deadline for the second time; the customer escalates. The team has already been commenting on Marek's lateness.

| Option | Answer text | Immediately | Hidden effect (week: values) | "What you didn't see" line | Sets flag |
| --- | --- | --- | --- | --- | --- |
| A | "Management is pushing, I'm just the messenger" (hand off responsibility) | Trust +1 | Week 6: Respect −2, Result −1 | The team heard the "messenger" line too. They now treat your requests as someone else's, and deadlines kept slipping. | – |
| B | Formal one-to-one: a clear expectation and a written summary | Trust −1, Result +1 | Week 6: Respect +2, Fairness +1 | Marek met the next deadline. The team saw that the same rules apply to your friend as to everyone else. | – |
| C | Talk informally, over a beer after work | Trust +1 | Week 6: Fairness −1 | Word got around that Marek's problem was settled over a beer. Others wonder whether they would get the same treatment. | – |
| D | Finish it yourself overnight | Result +2 | Week 6: Trust −1, Respect −1 | The team saw the work move from Marek's desk to yours overnight. Nobody learned what is expected now, and you are tired. | – |

### Week 6 – One place in the development programme

**Situation:** There is one place in the development programme: Marek or Jana?

| Option | Answer text | Immediately | Hidden effect (week: values) | "What you didn't see" line | Sets flag |
| --- | --- | --- | --- | --- | --- |
| A | Marek | Trust +1, Respect −1, Fairness −3 | – | – | – |
| B | Jana, with the criteria explained openly to the whole team | Trust −1, Respect +1, Fairness +2 | – | – | – |
| C | Let your own boss decide | Respect −2 | – | – | – |

### Debrief

- **What research says:** People promoted from within experience a conflict between friendship and role; none of the five strategies comes without cost (Unsworth et al., 2018). Treating team members differently harms team harmony (Yu et al., 2018). Explained criteria strengthen perceived fairness (Colquitt et al., 2001).
- **Sources:** Unsworth, K. L., Kragt, D., & Johnston-Billings, A. (2018). Am I a leader or a friend? The Leadership Quarterly, 29(6), 674–685. https://doi.org/10.1016/j.leaqua.2018.07.003; Yu, A., Matta, F. K., & Cornfield, B. (2018). Is LMX differentiation beneficial or detrimental for group effectiveness? Academy of Management Journal, 61(3), 1158–1188. https://doi.org/10.5465/amj.2016.1212; Colquitt, J. A., et al. (2001). Justice at the millennium. Journal of Applied Psychology, 86(3), 425–445. https://doi.org/10.1037/0021-9010.86.3.425
- **Counter-perspective:** Keeping the usual lunch with Marek can also be defended: dropping a long friendship overnight sends its own signal, and continuity can keep you approachable. It works best when the rest of the team sees the same openness and the same standards applied to everyone.
- **Question for you:** Which relationship on your team do you need to renegotiate rather than end?
- **Group Essential:** We are honest and speak up

---

## The Shadow Draft  ·  role: Leader of leaders  ·  role value: Pipeline

**Setup (shown before week 1):** You lead three team leads in {domain}. In two weeks, Petra presents her team's concept to the head of design. You think your own sketch is better. Ondřej leads a neighbouring team.

**People:**
- **Petra**: Team lead (reports to you) – Presents her team's concept to the head of design in two weeks.
- **Ondřej**: Team lead, neighbouring team
- **Head of design**: Reviews Petra's concept
- **Your boss**: Your manager

### Week 1 – Your sketch or Petra's concept

**Situation:** Petra presents in two weeks. You still think your own sketch is better.

| Option | Answer text | Immediately | Hidden effect (week: values) | "What you didn't see" line | Sets flag |
| --- | --- | --- | --- | --- | --- |
| A | Build your own draft in parallel and present it yourself | Result +2 | Week 3: Trust −2, Pipeline −3 | Petra's team found out there was a second draft. Your team leads concluded that their ideas only count until yours arrive. | `shadow` |
| B | Give Petra your idea as one input among others; she decides | Pipeline +1 | Week 3: Trust +1, Pipeline +1 | Petra used part of your idea and credited her team. Since then she asks for your input earlier. | `input` |
| C | Take over the presentation "because it matters" | Respect +1, Result +1 | Week 3: Pipeline −2 | Petra stopped preparing the next presentation in depth. Why bother, if you will take it over anyway? | `takeover` |
| D | Coach Petra with questions; no sketch of your own | Pipeline +2 | Week 3: Trust +1 | Petra told Ondřej about your questions. Both now bring you unfinished ideas earlier. | `coach` |

### Week 3 – Two teams, two visualisers

**Situation:** Petra and Ondřej are fighting over the same two visualisers. Both come to you.

**Situation instead, if flag `shadow` is set:** The head of design tells Petra: "Your boss had something better, didn't he?" Since then, Ondřej no longer brings in ideas of his own. Now Petra and Ondřej are fighting over the same two visualisers, and both come to you.

| Option | Answer text | Immediately | Hidden effect (week: values) | "What you didn't see" line | Sets flag |
| --- | --- | --- | --- | --- | --- |
| A | Decide yourself, quickly | Result +1 | Week 6: Pipeline −1 | Your quick call settled the dispute, and the next one landed on your desk too. Petra and Ondřej now wait for you to decide. | – |
| B | Let Petra and Ondřej solve it, with criteria and a deadline | Result −1, Pipeline +2 | Week 6: Result +1 | Petra and Ondřej agreed on a visualiser rota themselves. Both teams now deliver on a shared schedule. | – |
| C | Escalate to your own director | Respect −2 | – | – | – |

### Week 6 – Who could stand in for you?

**Situation:** Your boss asks: who could stand in for you?

| Option | Answer text | Immediately | Hidden effect (week: values) | "What you didn't see" line | Sets flag |
| --- | --- | --- | --- | --- | --- |
| A | "Nobody, at the moment" | Respect −1, Pipeline −2 | – | – | – |
| B | Name Petra, with a development plan | Respect +1, Pipeline +2 | – | – | – |
| C | Propose Petra and Ondřej as a tandem | Trust +1, Pipeline +1 | – | – | – |

### Debrief

- **What research says:** Under unstable hierarchy, leaders with a strong dominance motive tend to put their own power above the group's goal (Maner & Mead, 2010). Whoever leads leaders has to let go of their own specialist work and enable others (Charan et al., 2011).
- **Sources:** Maner, J. K., & Mead, N. L. (2010). The essential tension between leadership and power. Journal of Personality and Social Psychology, 99(3), 482–497. https://doi.org/10.1037/a0018559; Charan, R., Drotter, S., & Noel, J. (2011). The leadership pipeline (2nd ed.). Jossey-Bass.
- **Counter-perspective:** Stepping in with your own draft can be justified when the stakes are high and the team's concept has a real gap. Being open about it, and letting Petra decide what to use, keeps your expertise in play without taking the stage.
- **Question for you:** How would your team notice that you are competing with them?
- **Group Essential:** We not me

---

## Template for a new scenario

Copy this block once per new scenario. Plain text is fine; I'll handle the format.

**Title:**
**Role:** project lead without formal authority / new team lead / leader of leaders
**Role value:** Influence / Fairness / Pipeline (or suggest another)
**Setup (2–4 sentences: who are you, what is going on, what is at stake):**

**People (name – position – one sentence: what do they want or fear?):**
-
-
-

### Week 1 – short title
**Situation (2–4 sentences):**

| Option | Answer text | Immediately | Hidden effect (week: values) | "What you didn't see" line | Sets flag |
| --- | --- | --- | --- | --- | --- |
| A | | e.g. Result +2, Respect +1 | e.g. Week 3: Influence −3, Trust −1 | | e.g. `escalated` |
| B | | | | | |
| C | | | | | |
| D (optional) | | | | | |

### Week 3 – short title
**Situation:**
**Situation instead, if flag `…` is set (optional):**

| Option | Answer text | Immediately | Hidden effect (week: values) | "What you didn't see" line |
| --- | --- | --- | --- | --- |
| A | | | Week 6: … | |
| B | | | | |
| C | | | | |

### Week 6 – short title
**Situation:**

| Option | Answer text | Immediately |
| --- | --- | --- |
| A | | |
| B | | |
| C | | |

### Debrief
- **What research says (2–3 sentences + one source):**
- **Counter-perspective (why another path would also have been defensible):**
- **Question for you (for your own job):**
- **Group Essential:**
