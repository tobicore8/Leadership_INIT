# Boot & Wasser – Konzept

*Arbeitstitel. Serious Game für Menschen im Übergang in eine Führungsrolle.*
*Škoda Auto × 42 Prague Hackathon, 3.–4. Dezember 2026. Stand: 30.11.2026.*

> 水能载舟，亦能覆舟 – Wasser kann das Boot tragen, aber es auch zum Kentern bringen.
> Das Team ist das Wasser, die Führungskraft das Boot.

---

## 1. Positionierung in einem Satz

Ein rollenadaptiver Dilemma-Simulator für die ersten 90 Tage in einer neuen Führungsrolle: für Projektleiter ohne Weisungsbefugnis, neue Teamleiter und neue Leiter von Führungskräften, mit den Volkswagen Group Essentials als Wertachsen und mit Konsequenzen, die das Team erst später zeigt.

**Abgrenzung:**

| Marktlager | Beispiele | Unser Unterschied |
| --- | --- | --- |
| Business-Simulationen | BTS, Celemi, TOPSIM, HBP | Beziehungen statt Bilanzen |
| KI-Rollenspiele / Avatare | Mursion, Strivr, Retorio | Entscheidungsfolgen über Wochen statt ein einzelnes Gespräch |
| KI-Coaching | BetterUp, CoachHub, Valence | Übung vor dem Ernstfall statt Beratung im Moment |

Nächster Konkurrent: **Abilitie** (Management Challenge und Director Challenge). Niemand hat einen eigenen Pfad für **laterale Führung** (Projektleiter ohne Weisungsbefugnis). Das ist unser stärkstes Argument.

---

## 2. Problem

- In der CCL-Studie mit 295 Erstführungskräften war „Menschen führen und Autorität zeigen“ mit 59 % die häufigste Herausforderung; 58 % hatten keinerlei Training erhalten (Gentry et al., 2014).
- Neue Führungskräfte verwechseln Führung mit Kontrolle und unterschätzen, wie sehr sie von Menschen ohne formale Unterstellung abhängen (Hill, 2007).
- Die Übergänge „Mitarbeitende führen“ und „Führungskräfte führen“ verlangen jeweils neue Arbeitswerte; für die zweite Ebene gibt es in vielen Firmen kaum Programme (Charan et al., 2011).
- Volkswagen setzt für Unternehmenskultur keine messbaren Ziele und überwacht die Wirkung der Maßnahmen derzeit nicht (Volkswagen AG, Annual Report 2024).

---

## 3. Zielgruppe und Rollen

| Rolle | Machtbasis | Rollenwert im Spiel | Typische Falle |
| --- | --- | --- | --- |
| **Projektleiter** (laterale Führung) | Keine Weisungsbefugnis; Verständigung, Expertise, Vertrauen | **Einfluss** | Eskalation über die Linie hinweg |
| **Erste Führungsebene** | Disziplinarisch, muss aber zugestanden werden | **Fairness** (wahrgenommene Gerechtigkeit im Team) | Ex-Kollegen bevorzugen, Konflikte aufschieben, selbst machen |
| **Senior Manager** (führt Führungskräfte) | Formal, wirkt nur indirekt | **Pipeline** (Entwicklung der eigenen Führungskräfte) | Mit dem eigenen Team konkurrieren |

Volkswagen unterscheidet selbst drei Laufbahnen: Führung, Projekt, Fachexperte. Ob das bei Škoda genauso gilt, ist bei HR zu klären.

---

## 4. Spielprinzip

### 4.1 Kernschleife

1. **Rollen-Intake** (einmalig): Stellenbeschreibung einfügen. Die KI ordnet einer der drei Rollen zu, nennt die Gründe und schlägt Kontext vor (Fachgebiet, Teamgröße, Stakeholder). Die Spielerin kann die Rolle korrigieren.
2. **Dilemma der Woche:** kuratiertes Szenario, mit Namen und Fachgebiet aus dem Intake.
3. **Entscheidung:** „Was würden Sie tun?“ – drei bis vier Optionen, keine ist eindeutig richtig.
4. **Folgen:** Ein Teil wirkt sofort und sichtbar, ein Teil wird verdeckt gespeichert und taucht zwei bis vier Spielwochen später als „Echo“ auf.
5. **Debriefing** am Ende des Szenarios: Kausalkette, Literaturkarte, Reflexionsfrage.

### 4.2 Werte

Vier Werte, Skala 0–10, Start bei 5:

- **Vertrauen** – trägt das Wasser das Boot?
- **Respekt** – wird die Rolle zugestanden?
- **Ergebnis** – liefert das Team?
- **Rollenwert** – Einfluss, Fairness oder Pipeline (siehe Abschnitt 3)

**Kenterregel:** Fällt Vertrauen oder Respekt auf 2 oder darunter, kentert das Boot. Das Szenario endet sofort mit Debriefing. Ein hohes Ergebnis rettet das Boot nicht. Das ist die Kernbotschaft.

### 4.3 Visualisierung des Leitmotivs

- Wasserstand = Vertrauen (hoch: Boot liegt ruhig; niedrig: Boot sitzt fast auf).
- Neigung des Boots = Ungleichgewicht zwischen Ergebnis und Vertrauen.
- Wellenhöhe = sinkender Respekt.
- Kentern = Animation plus Übergang ins Debriefing.

### 4.4 Verzögerte Folgen

Jede Option kann sofortige Effekte und verzögerte Effekte haben. Verzögerte Effekte erscheinen in einer späteren Woche mit einer Erzählzeile („Was du nicht gesehen hast: …“). Hintergrund: Menschen unterschätzen Verzögerungen in dynamischen Systemen systematisch (Sterman, 1989).

### 4.5 Debriefing-Karte

| Feld | Inhalt |
| --- | --- |
| Dein Weg | Die eigenen Entscheidungen und welche Folgen sie ausgelöst haben, inklusive der verdeckten |
| Was die Forschung sagt | Ein Konzept, zwei bis drei Sätze, eine Quelle |
| Gegenperspektive | Warum ein anderer Weg auch vertretbar gewesen wäre |
| Frage an dich | Eine Reflexionsfrage für den eigenen Alltag |
| Group Essential | Welcher Konzernwert berührt war |

Keine Note, kein „richtig“. Das Spiel kann wiederholt werden; die Verläufe lassen sich vergleichen (Fehlermanagement-Training, Keith & Frese, 2008).

---

## 5. Szenarien für das MVP

Ein Szenario pro Rolle, jeweils drei Entscheidungspunkte: Woche 1, Woche 3, Woche 6. Effekte sind Startwerte fürs Balancing. Format: `sofort` / `verzögert (Fälligkeitswoche)`.
Platzhalter in geschweiften Klammern füllt der Intake: `{domain}`, `{product}`, Namen.

### 5.1 „Der VR-Review“ – Projektleiter

**Ausgangslage:** Du führst ein Projekt, das Design-Reviews in {domain} von physischen Modellen auf VR umstellt. Weisungsbefugnis hast du über niemanden. Beteiligte: Hana (Leiterin Modellbau, ihr Budget hängt an physischen Modellen), Tomáš (Engineering Lead), Lukas (Controlling), ein Director als Sponsor.

**Woche 1 – Hana blockiert den ersten VR-Review.**

| Option | Sofort | Verzögert | Flag |
| --- | --- | --- | --- |
| A Beim Sponsor eskalieren | Ergebnis +2, Respekt +1 | Woche 3: Einfluss −3, Vertrauen −1 | `escalated` |
| B Hana fragen, was sie verliert, und einen Hybrid-Review entwerfen, an dem ihr Team mitarbeitet | Ergebnis −1 | Woche 3: Einfluss +2, Vertrauen +1 | `understood` |
| C Pilotdaten zu Zeit- und Kostenersparnis vorlegen | Ergebnis +1, Respekt +1 | Woche 3: Einfluss +1 | `data` |
| D Abwarten, besseren Moment suchen | Ergebnis −1 | Woche 3: Respekt −1 | – |

**Woche 3 – Textvariante nach Flag:**

- `escalated`: Hana macht formal mit; ihr Team meldet plötzlich Probleme mit den Headsets. Tomáš fragt halb im Scherz, ob du bei ihm auch zum Director gehst.
- `understood`: Hana bietet an, den nächsten Review mitzumoderieren. Dafür will sie eine eigene Budgetzeile für ihr Team.
- sonst: Tomáš will VR für seinen Toleranz-Review, Hana bleibt skeptisch.

| Option | Sofort | Verzögert |
| --- | --- | --- |
| A Hanas Budgetfrage gemeinsam mit ihr zu Lukas bringen | Einfluss +1 | Woche 6: Ergebnis +2 |
| B Nur mit Tomáš weitermachen und einen schnellen Erfolg zeigen | Ergebnis +2 | Woche 6: Einfluss −1, Vertrauen −1 |
| C Den Sponsor bitten, VR für alle Reviews vorzuschreiben | Ergebnis +2, Respekt +1 | Woche 6: Vertrauen −2, Einfluss −2 |

**Woche 6 – Quartalsreview beim Director.**

| Option | Sofort |
| --- | --- |
| A Als eigenen Erfolg präsentieren | Respekt +1, Einfluss −1 |
| B Gemeinsam mit Hana und Tomáš präsentieren | Vertrauen +1, Einfluss +2 |
| C Hana den Hybrid-Teil präsentieren lassen | Einfluss +2, Respekt −1 |

**Debriefing:** Laterales Führen stützt sich auf Verständigung, Macht und Vertrauen (Kühl, 2017). Neue Führungskräfte hängen gerade von Menschen ab, über die sie keine formale Autorität haben (Hill, 2007). Group Essential: „Brückenbauer statt Gatekeeper“.
*Frage:* Wessen „lokale Rationalität“ hast du in deinem eigenen Projekt noch nicht verstanden?

### 5.2 „Mittagessen mit Marek“ – erste Führungsebene

**Ausgangslage:** Du bist seit heute Teamleiterin in {domain}. Gestern warst du noch Kollegin. Marek ist seit Jahren dein Freund im Team. Jana ist still, liefert aber die besten Ergebnisse.

**Woche 1 – Marek steht um 12 Uhr an deinem Tisch: „Wie immer?“ Gleichzeitig laden dich die anderen Teamleiter ein.**
Die Optionen entsprechen den Strategien aus Unsworth et al. (2018).

| Option | Sofort | Verzögert | Flag |
| --- | --- | --- | --- |
| A Mit Marek wie immer (Rollen überlappen) | Vertrauen +1 | Woche 3: Fairness −2, Respekt −1 | `overlap` |
| B Mit den Teamleitern; Marek offen erklären, warum, und für Freitag verabreden (Sphären trennen) | Vertrauen −1, Respekt +1 | Woche 3: Fairness +1 | `divide` |
| C Das ganze Team zum Mittagessen einladen | Vertrauen +1 | Woche 3: Fairness +1 | `team` |
| D Marek ausweichen und am Schreibtisch essen (Freundschaft beenden) | Vertrauen −2 | Woche 3: Respekt −1 | `withdraw` |

**Woche 3 – Marek verpasst zum zweiten Mal eine Frist; der Kunde eskaliert.**
Textvariante: Bei `overlap` hat das Team Mareks Verspätung schon kommentiert.

| Option | Sofort | Verzögert |
| --- | --- | --- |
| A „Das Management macht Druck, ich bin nur der Bote“ (Verantwortung abgeben) | Vertrauen +1 | Woche 6: Respekt −2, Ergebnis −1 |
| B Formelles Einzelgespräch, klare Erwartung, schriftliche Zusammenfassung | Vertrauen −1, Ergebnis +1 | Woche 6: Respekt +2, Fairness +1 |
| C Informell nach Feierabend beim Bier | Vertrauen +1 | Woche 6: Fairness −1 |
| D Nachts selbst fertig machen | Ergebnis +2 | Woche 6: Vertrauen −1, Respekt −1 |

**Woche 6 – Ein Platz im Entwicklungsprogramm: Marek oder Jana?**

| Option | Sofort |
| --- | --- |
| A Marek | Vertrauen +1, Fairness −3, Respekt −1 |
| B Jana, mit offen erklärten Kriterien fürs ganze Team | Fairness +2, Respekt +1, Vertrauen −1 |
| C Den eigenen Chef entscheiden lassen | Respekt −2 |

**Debriefing:** Intern Beförderte erleben einen Konflikt zwischen Freundschaft und Rolle; keine der fünf Strategien ist kostenlos (Unsworth et al., 2018). Unterschiedliche Behandlung im Team schadet der Harmonie (Yu et al., 2018). Erklärte Kriterien stärken die wahrgenommene Gerechtigkeit (Colquitt et al., 2001). Group Essential: „We are honest and speak up“.
*Frage:* Welche Beziehung in deinem Team musst du neu verhandeln, statt sie zu beenden?

### 5.3 „Der Schattenentwurf“ – Senior Manager

**Ausgangslage:** Du leitest drei Teamleiter in {domain}. Petra präsentiert in zwei Wochen das Konzept ihres Teams beim Designchef. Du hältst deine eigene Skizze für besser. Ondřej leitet ein Nachbarteam.

**Woche 1**

| Option | Sofort | Verzögert | Flag |
| --- | --- | --- | --- |
| A Parallel einen eigenen Entwurf bauen und selbst präsentieren | Ergebnis +2 | Woche 3: Pipeline −3, Vertrauen −2 | `shadow` |
| B Petra die Idee als einen Input geben; sie entscheidet | Pipeline +1 | Woche 3: Vertrauen +1, Pipeline +1 | `input` |
| C Die Präsentation übernehmen, „weil es wichtig ist“ | Ergebnis +1, Respekt +1 | Woche 3: Pipeline −2 | `takeover` |
| D Petra mit Fragen coachen, keine eigene Skizze | Pipeline +2 | Woche 3: Vertrauen +1 | `coach` |

**Woche 3 – Textvariante nach Flag:**

- `shadow`: Der Designchef sagt Petra, „dein Chef hatte da ja noch was Besseres“. Ondřej bringt seitdem keine eigenen Ideen mehr ein.
- sonst: Petra und Ondřej streiten um dieselben zwei Visualisierer. Beide kommen zu dir.

| Option | Sofort | Verzögert |
| --- | --- | --- |
| A Selbst schnell entscheiden | Ergebnis +1 | Woche 6: Pipeline −1 |
| B Petra und Ondřej lösen lassen, mit Kriterien und Frist | Ergebnis −1, Pipeline +2 | Woche 6: Ergebnis +1 |
| C An den eigenen Director eskalieren | Respekt −2 | – |

**Woche 6 – Dein Chef fragt: Wer könnte dich vertreten?**

| Option | Sofort |
| --- | --- |
| A „Im Moment niemand“ | Pipeline −2, Respekt −1 |
| B Petra nennen, mit Entwicklungsplan | Pipeline +2, Respekt +1 |
| C Petra und Ondřej als Tandem vorschlagen | Pipeline +1, Vertrauen +1 |

**Debriefing:** Unter unsicherer Hierarchie neigen Führende mit hohem Dominanzmotiv dazu, die eigene Macht über das Gruppenziel zu stellen (Maner & Mead, 2010). Wer Führungskräfte führt, muss eigene Facharbeit loslassen und andere befähigen (Charan et al., 2011). Group Essential: „We not me“.
*Frage:* Woran würde dein Team merken, dass du mit ihm konkurrierst?

---

## 6. Rolle der KI

**Was die KI tut:**

1. Stellenbeschreibung klassifizieren: `project_lead`, `first_line` oder `senior`, mit Konfidenz und Begründung.
2. Kontext extrahieren: Fachgebiet, Teamgröße, ob direkt Berichtende selbst führen, wichtige Schnittstellen.
3. Platzhalter in kuratierten Szenarien füllen.

**Was die KI nicht tut:**

- Keine Konsequenzen berechnen (das macht eine deterministische Engine).
- Keine Szenarien frei erfinden.
- Keine Bewertung von Personen.

**Fallback:** Ohne API-Zugang greift eine Schlüsselwort-Heuristik, und die Rolle lässt sich manuell wählen. Die Demo muss offline laufen.

**Intake-Ausgabe (JSON):**

```json
{
  "role": "project_lead | first_line | senior",
  "confidence": 0.0,
  "reasons": ["..."],
  "context": {
    "domain": "z. B. Exterieur-Design",
    "team_size": 0,
    "reports_are_managers": false,
    "stakeholders": ["..."]
  }
}
```

---

## 7. Ethik und Recht

- Spielergebnisse werden **nicht** zur Bewertung, Auswahl oder Beförderung von Personen genutzt. Sonst kann das System unter Anhang III Nr. 4 des EU AI Act als Hochrisiko-KI gelten.
- **Keine** Mimik-, Stimm- oder Emotionsanalyse; Emotionserkennung am Arbeitsplatz ist grundsätzlich verboten.
- Stellenbeschreibungen werden nicht gespeichert. Später nur anonymisierte, aggregierte Auswertung.
- Keine Škoda-Logos oder Markenbilder ohne Freigabe.

---

## 8. Scope

| MVP (Hackathon) | Später |
| --- | --- |
| Intake mit KI und Fallback | Szenariobibliothek pro Rolle (10–12 Wochen) |
| 3 Szenarien, je 3 Entscheidungen | Weitere Themen: Leistungsgespräch, Führen nach oben, Mentor-Joker |
| Engine mit vier Werten, Kenterregel, verzögerten Effekten | Kleingruppenmodus (3 Personen entscheiden gemeinsam) |
| Boot-und-Wasser-Visualisierung (SVG/CSS) | Tschechisch und Deutsch |
| Debriefing-Karte | Wirkungsmessung: SJT-Vor- und Nachtest, Selbstwirksamkeit |
| Englische Oberfläche | Einbindung ins Vorbildprogramm / Škoda Academy |

---

## 9. Pitch (3 Minuten)

1. **Hook (20 s):** Das chinesische Sprichwort. „Jede neue Führungskraft sitzt in diesem Boot.“
2. **Problem (30 s):** 59 % kämpfen mit Autorität; 58 % ohne Training; Projektleiter ohne Weisungsbefugnis bekommen gar nichts.
3. **Live-Demo (90 s):** Stellenbeschreibung einfügen → Rolle Projektleiter → Eskalation wählen → Ergebnis steigt → zwei Wochen später kommt das Echo → Debriefing.
4. **Warum es wirkt (20 s):** Übung mit Feedback und erlaubten Fehlern wirkt nachweislich besser als Theorie; das Spiel ist der Übungsbaustein, kein Ersatz für Training.
5. **Warum Škoda (20 s):** Group Essentials als Wertachsen, drei Laufbahnen, messbare Kultur.

---

## 10. Offene Fragen an HR

1. Gibt es ein Škoda-eigenes Führungsleitbild?
2. Gelten die drei Volkswagen-Laufbahnen (Führung, Projekt, Fachexperte) auch bei Škoda?
3. Welche Sprachen braucht das Spiel?
4. Wo würde es eingesetzt: Onboarding neuer Führungskräfte, Vorbildprogramm, Škoda Academy?

---

## Kernquellen

- Charan, R., Drotter, S., & Noel, J. (2011). *The leadership pipeline* (2. Aufl.). Jossey-Bass.
- Colquitt, J. A., et al. (2001). Justice at the millennium. *Journal of Applied Psychology, 86*(3), 425–445. https://doi.org/10.1037/0021-9010.86.3.425
- Gentry, W. A., Logan, P., & Tonidandel, S. (2014). *Understanding the leadership challenges of first-time managers* [White Paper]. CCL. https://doi.org/10.35613/ccl.2014.1021
- Hill, L. A. (2007). Becoming the boss. *Harvard Business Review, 85*(1), 48–56.
- Keith, N., & Frese, M. (2008). Effectiveness of error management training. *Journal of Applied Psychology, 93*(1), 59–69. https://doi.org/10.1037/0021-9010.93.1.59
- Kühl, S. (2017). *Laterales Führen*. Springer VS. https://doi.org/10.1007/978-3-658-13429-7
- Lacerenza, C. N., et al. (2017). Leadership training design, delivery, and implementation. *Journal of Applied Psychology, 102*(12), 1686–1718. https://doi.org/10.1037/apl0000241
- Maner, J. K., & Mead, N. L. (2010). The essential tension between leadership and power. *Journal of Personality and Social Psychology, 99*(3), 482–497. https://doi.org/10.1037/a0018559
- Sterman, J. D. (1989). Modeling managerial behavior. *Management Science, 35*(3), 321–339. https://doi.org/10.1287/mnsc.35.3.321
- Unsworth, K. L., Kragt, D., & Johnston-Billings, A. (2018). Am I a leader or a friend? *The Leadership Quarterly, 29*(6), 674–685. https://doi.org/10.1016/j.leaqua.2018.07.003
- Yu, A., Matta, F. K., & Cornfield, B. (2018). Is LMX differentiation beneficial or detrimental for group effectiveness? *Academy of Management Journal, 61*(3), 1158–1188. https://doi.org/10.5465/amj.2016.1212
- Volkswagen AG. (2025). *Annual Report 2024: Corporate culture*. https://annualreport2024.volkswagen-group.com/sustainability-report/business-conduct-information/corporate-culture.html

Vollständige Analyse mit Wettbewerbsvergleich: Dokument „Serious Game für neue Führungskräfte – Literatur- und Wettbewerbsanalyse“.
