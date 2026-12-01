// German UI strings (informal "du").
import type { Environment, Level, MetricKey } from "../types";
import type { Strings } from "./en";

export const de: Strings = {
  languageNav: "Sprache",
  appTitle: "Leadership INIT",
  proverbOriginal: "水能载舟，亦能覆舟",
  proverb: "Wasser kann das Boot tragen, aber es auch zum Kentern bringen.",
  proverbGloss: "Das Team ist das Wasser, die Führungskraft das Boot.",
  heroLabel: "Chinesisches Sprichwort",

  whereNow: "Wo stehst du gerade?",
  environmentLabel: "Wo arbeitest du?",
  environments: {
    office: "Büro & hybrid",
    shopfloor: "Produktion & Shopfloor",
  } satisfies Record<Environment, string>,
  roleCards: {
    office: {
      no_authority: {
        title: "Projektleitung ohne Weisungsbefugnis",
        conflict: "Du sollst etwas durchsetzen, ohne jemandem etwas anordnen zu können.",
      },
      first_line: {
        title: "Neue Teamleitung",
        conflict: "Gestern warst du Teil des Teams, heute führst du es – und alte Freundschaften kommen der Rolle in die Quere.",
      },
      senior: {
        title: "Führungskraft von Führungskräften",
        conflict: "Deine Wirkung läuft über andere Führungskräfte – und die Versuchung ist groß, mit dem eigenen Team zu konkurrieren.",
      },
    },
    shopfloor: {
      no_authority: {
        title: "Teamsprecher/in",
        conflict: "Du bist die sichtbarste Person am Band, kannst aber niemandem etwas anordnen.",
      },
      first_line: {
        title: "Meister/in",
        conflict: "Ausbringung, Qualität und Sicherheit ziehen in verschiedene Richtungen – und die ganze Schicht schaut, wie du entscheidest.",
      },
      senior: {
        title: "Produktionsleitung (führt Meister)",
        conflict: "Deine Prioritäten prägen das Sicherheitsklima in jeder Gruppe unter dir.",
      },
    },
  } satisfies Record<Environment, Record<Level, { title: string; conflict: string }>>,
  shopfloorTitlesNote: "Berufsbezeichnungen in der Produktion unterscheiden sich je nach Werk.",
  scenarioCount: (n: number) => `${n} Szenarien`,
  noGradeLine: "Keine Note, keine einzig richtige Antwort. Fehler sind erlaubt.",
  statLine: "58 % der neuen Führungskräfte bekommen keinerlei Training.",
  sourcesLabel: "Quelle",
  statSource:
    "Gentry, W. A., Logan, P., & Tonidandel, S. (2014). Understanding the leadership challenges of first-time managers. Center for Creative Leadership.",
  settingNote: "Nordwerk Automotive und das Programm Kestrel sind frei erfunden.",
  continueWhereLeft: "Weiter, wo du aufgehört hast",
  continueScenario: (title: string, i: number, n: number) => `${title} · Szenario ${i} von ${n}`,
  watchIntroAgain: "Intro nochmal ansehen",
  hideIntro: "Intro ausblenden",
  welcomeBack: (name?: string) => (name ? `Willkommen zurück, ${name}!` : "Willkommen zurück!"),
  privacyNote: "Dein Fortschritt wird nur in diesem Browser auf diesem Gerät gespeichert. Nichts wird irgendwohin gesendet.",
  pastRuns: "Deine bisherigen Durchläufe",
  runOutcome: { afloat: "Über Wasser geblieben", capsized: "Gekentert" },
  openDebrief: "Debriefing öffnen",
  deleteData: "Meine Daten löschen",
  deleteConfirm: "Deinen Namen und alle gespeicherten Durchläufe aus diesem Browser löschen?",
  videoTitle: "Einführungsvideo",

  scenarioOf: (i: number, n: number) => `Szenario ${i} von ${n}`,
  competency: "Kompetenz",
  whatWouldYouDo: "Was würdest du tun?",
  energyCost: (n: number) => (n === 0 ? "Keine Energie" : `Energie ${n}`),
  notAffordable: "Nicht genug Energie",
  autopilot: "Keine Energie mehr: Du bist im Autopiloten. Es bleiben nur Optionen, die nichts kosten.",
  autopilotFallback: "Deine Energie reicht hier für keine Option. Nur die am wenigsten aufwendigen sind verfügbar.",
  yourChoice: "Deine Entscheidung",
  immediateEffects: "Sofort",
  noImmediate: "Keine sichtbare Veränderung.",
  whatHappens: "Was passiert",
  earlierDecision: "Wegen einer früheren Entscheidung",
  research: "Was die Forschung sagt",
  sources: "Quellen",
  continue: "Weiter",
  toSummary: "Kapitel-Debriefing",
  consequenceTitle: "Seit deiner letzten Entscheidung",
  consequenceDelayed: (when: string) => `Folge (${when})`,
  consequenceEnter: "Aus einer früheren Entscheidung",
  capsizedTitle: "Das Boot ist gekentert.",
  capsizedText: "Team, Standing oder Ergebnis ist auf 0 gefallen. Führungsversagen: Das Kapitel endet hier.",

  metricNames: { team: "Team", standing: "Standing", result: "Ergebnis" } satisfies Record<MetricKey, string>,
  metricHints: {
    team: "Vertrauen, psychologische Sicherheit und wahrgenommene Fairness in deinem eigenen Team.",
    standing: "Deine Glaubwürdigkeit nach oben und zur Seite: Chef, Vorstand, andere Führungskräfte, andere Abteilungen, Lieferanten.",
    result: "Lieferung: Qualität, Termine, Kosten, Meilensteine des Programms.",
  } satisfies Record<MetricKey, string>,
  energy: "Energie",
  energyHint: "Zeit und Aufmerksamkeit für dieses Kapitel. Aufwendige Optionen kosten mehr; bei 0 bist du im Autopiloten.",

  castTitle: "Wer ist wer",
  you: "Du",
  involvedNow: "In dieser Entscheidung",
  moreInfo: "Mehr Infos",
  lessInfo: "Weniger Infos",

  backToRoles: "← Zurück zu den Rollen",
  leaveTitle: "Kapitel verlassen?",
  leaveText: "Dein Fortschritt ist auf diesem Gerät gespeichert. Du kannst später auf der Startseite weitermachen.",
  leave: "Verlassen",
  stay: "Bleiben",
  energyWas: (n: number) => `sonst Energie ${n}`,
  chartTitle: "Team, Standing und Ergebnis im Verlauf des Kapitels",
  chartStart: "Start",
  chartAfter: (i: number) => `Nach ${i}`,
  chartTable: "Als Tabelle anzeigen",
  chartPoint: "Zeitpunkt",
  summaryTitle: "Kapitel-Debriefing",
  leadershipFailure: "Führungsversagen",
  summaryNoGrade: "Es gibt keine Note und keinen einzig richtigen Weg. Schau, was jede Entscheidung gekostet hat – und wann.",
  yourPath: "Dein Weg",
  energyLeft: (n: number) => `Übrige Energie: ${n}`,
  replay: "Kapitel nochmal spielen",
  tryAnotherRole: "Andere Rolle ausprobieren",

  boatLabel: (team: number, standing: number, result: number, capsized: boolean) =>
    capsized
      ? "Das Boot ist gekentert."
      : `Boot auf dem Wasser. Der Wasserstand zeigt Team ${team} von 10, die Wellen zeigen Standing ${standing} von 10, die Neigung zeigt Ergebnis ${result} im Verhältnis zum Team.`,
};
