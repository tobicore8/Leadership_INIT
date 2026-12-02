# Czech texts to check (native speaker)

New or changed Czech texts from update v2.1. All other Czech texts were also translated without a native review (see README, Content status).

## Scenario texts (content/scenarios/i18n/cs/)

- s10 option A: outcome (today), when, later
- s10 option B: outcome (today), when, later
- s16 option A: outcome (today), when, later
- s17 option A: outcome (today), when, later
- s17 option C: outcome (today), when, later
- s18 option A: outcome (today), when, later
- s19 option B: outcome (today), when, later
- s19 option C: outcome (today), when, later
- s20 option A: outcome (today), when, later
- s20 option C: outcome (today), when, later
- s21 option A: outcome (today), when, later
- s23 option A: outcome (today), when, later
- s24 option A: outcome (today), when, later
- s25 option A: outcome (today); callback SHORTCUT_NORM: when, later
- s03 callback MAREK_ALLY: note
- s03 callback MAREK_COLD: note
- s18 callback SNITCH_LABEL: note
- s19 callback ROTATION_RESET: note
- s12 variants.shopfloor: all texts
- s13 variants.shopfloor: all texts
- s15 variants.shopfloor: all texts
- s16 variants.shopfloor: all texts
- s04 option A: outcome
- s04 option B: outcome
- s04 option D: outcome
- s06 option A: outcome
- s10 option D: outcome
- s12 option B: outcome; variants.shopfloor option B: outcome

## UI strings (lib/i18n/cs.ts)

- The block marked `// TODO: native check (new in v2.1)`: back link, leave confirmation, energy note, chart labels.

## Start page redesign (lib/i18n/cs.ts)

New or changed strings, marked `// TODO: native check`:

- `heroTitle`: "Tvoje první měsíce ve vedoucí roli. Vyzkoušej si je předem."
- `heroText`: "Krátké, realistické scénáře. Udělej těžká rozhodnutí dřív, než na ně dojde v práci."
- `heroFacts`: "Žádné známky · Bez přihlášení · cca 15 min"
- `watchIntro`: "Přehrát úvod (0:32)"
- `whereNow`: "Kde pracuješ?"
- `proverbGloss`: "Tým je voda. Ty jsi loď."
- `playTime` / `playTimeLabel`: "~10 min" / "asi 10 minut"

## Start page "Horizon" (lib/i18n/cs.ts)

Block marked `// TODO: native check (start page, design "Horizon")`, plus `close`:

- `proverbGloss`: "Tým je voda. / Ty jsi loď."
- `heroEyebrow`: "Simulátor vedení lidí"
- `heroTitle` / `heroTitleEm`: "Tvoje první měsíce ve vedoucí roli." / "Vyzkoušej si je předem."
- `heroText`: "Krátké, realistické situace ze skutečných projektů a skutečných směn. Udělej těžká rozhodnutí tady, dřív než na ně dojde v práci, a uvidíš, co stojí tvůj tým."
- `chooseRole`: "Vyber si roli"
- `continueButton`: "Pokračovat · <role>, situace X z Y"
- `watchIntro`: "Přehrát úvod"
- `metaLine`: "Žádné známky · Bez přihlášení · 10–20 minut na roli"
- `step1` / `step2`: "Krok 1" / "Krok 2 · Vyber situaci, ve které jsi"
- `roleNumber`: "Č. 1"
- `situations`: "4 situace", "9 situací" (2–4 vs. 5+)
- `close`: "Zavřít"

## Chapters per role and result screen (lib/i18n/cs.ts)

- Block `// TODO: native check (chapters per role)`: chapter titles, "3 kapitoly", "každá ~10–20 min", "Kapitola 1", "Vyber si kapitolu", "Odehráno", "Další na řadě".
- `askYourself`: "Zeptej se sám/sama sebe"; `tryThisMonday`: "Vyzkoušej v pondělí".

## S26–S36 (hard parts) (content/scenarios/i18n/cs/)

New files, translated without a native review. Every text field in these files is new: title, competency, you, situation, debrief, reflection, tryThis, cast (name, position, details, declined aliases), option label/description/outcome, when/later, callback notes (with when/later for addDelayed), and the shopfloor variant texts.

- s26 „Kvóta“: all base texts; callbacks FAVOURITISM, BLURRED_BOUNDARY
- s27 „Cíl z doby před škrty“: all base texts; callbacks CONTROLLING_BURNED
- s28 „Třetí rozhovor“: all base texts; callbacks BLURRED_BOUNDARY
- s29 „Pondělky“: all base texts; variants.shopfloor: all texts
- s30 „Dva lidé, jeden tým“: all base texts; callbacks BLURRED_BOUNDARY, JANA_PASSED_OVER; variants.shopfloor: all texts
- s31 „Přidání, které dát nemůžeš“: all base texts; callbacks JANA_PASSED_OVER, RATED_ON_EVIDENCE
- s32 „Zbývají čtyři týdny“: all base texts; callbacks LEO_DEPENDENT, LEO_GROWING
- s33 „Prosím, nikomu to neříkej“: all base texts; variants.shopfloor: all texts
- s34 „Diagnóza“: all base texts; callbacks BLURRED_BOUNDARY
- s35 „Vyúčtování cesty“: all base texts; callbacks HANNAH_CYNIC, HANNAH_ALLY
- s36 „Jméno na seznamu“: all base texts; callbacks HANNAH_ALLY, HANNAH_CYNIC; variants.shopfloor: all texts

Terms chosen for these files (please check they sound natural; used consistently across S26–S36):

- forced distribution / curve: „vynucená distribuce“, title „Kvóta“; ratings „Překračuje očekávání“ / „Splňuje očekávání“ (short „Překračuje“ / „Splňuje“)
- calibration: „kalibrace“, „kalibrační schůzka“
- performance improvement plan: „formální plán zlepšení“; check-ins: „průběžné schůzky“
- employee assistance programme: „program pomoci zaměstnancům (EAP)“; occupational health: „závodní lékař“
- probation: „zkušební doba“; escalation of commitment: „eskalace závazku“
- return-to-work talk: „rozhovor po návratu“; doctor's note: „potvrzení od lékaře“
- pay freeze / annual round / salary band: „zmrazení platů“ / „roční kolo úprav platů“ / „mzdové pásmo“; counter-offer: „protinabídka“
- tooling freeze: „zmrazení nástrojů“; programme board: „programová rada“; contractors: „externisté“
- code of conduct: „etický kodex“; suspected misconduct: „podezření na pochybení“; Compliance: „compliance“ (lower case, as a department)
- harassment: „obtěžování“; retaliation: „odveta“; complaints process: „postup pro stížnosti“; trainee: „stážistka“
- works council: „odbory“ (as in s22); temporary workers: „dočasní pracovníci“; setter: „seřizovač“; jumper: „skokan“; robot cell: „robotická buňka“; break room: „odpočívárna“; start-of-shift meeting: „porada na začátku směny“
- task vs. relationship conflict: „věcný“ vs. „vztahový konflikt“; set-up-to-fail syndrome kept in English

Phrasings to look at in particular: s28 A later („zrovna si něčím procházím“ jako propustka), s30 shopfloor „odfláknutou“, s33 tryThis (the sentence to learn), s35 C outcome (avoids gendered plural: „o které se ucházela i ona“), s29 B description (Všiml/a jsem si …).
