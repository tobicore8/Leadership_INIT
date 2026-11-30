// German UI strings (informal "du", as in KONZEPT.md).
import type { Role, ValueKey } from "../types";
import type { Strings } from "./en";

export const de: Strings = {
  languageNav: "Sprache",
  appTitle: "Boot & Wasser",
  proverbOriginal: "水能载舟，亦能覆舟",
  proverb: "Wasser kann das Boot tragen, aber es auch zum Kentern bringen.",
  proverbGloss: "Das Team ist das Wasser, die Führungskraft das Boot.",
  heroLabel: "Chinesisches Sprichwort",
  whereNow: "Wo stehst du gerade?",
  roleCards: {
    project_lead: {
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
  } satisfies Record<Role, { title: string; conflict: string }>,
  noGradeLine: "Keine Note, keine einzig richtige Antwort. Fehler sind erlaubt.",
  statLine: "58 % der neuen Führungskräfte bekommen keinerlei Training.",
  sourcesLabel: "Quelle",
  statSource: "Gentry, W. A., Logan, P., & Tonidandel, S. (2014). Understanding the leadership challenges of first-time managers. Center for Creative Leadership.",
  continueWhereLeft: "Weiter, wo du aufgehört hast",
  continueScenario: (title: string, week: number) => `${title} · Woche ${week}`,
  watchIntroAgain: "Intro nochmal ansehen",
  hideIntro: "Intro ausblenden",
  playIntro: "Einführungsvideo abspielen",
  welcomeBack: (name?: string) => (name ? `Willkommen zurück, ${name}!` : "Willkommen zurück!"),
  privacyNote: "Dein Fortschritt wird nur in diesem Browser auf diesem Gerät gespeichert. Nichts wird irgendwohin gesendet.",
  pastRuns: "Deine bisherigen Durchläufe",
  runOutcome: { afloat: "Über Wasser geblieben", capsized: "Gekentert" },
  openDebrief: "Debriefing öffnen",
  deleteData: "Meine Daten löschen",
  deleteConfirm: "Deinen Namen und alle gespeicherten Durchläufe aus diesem Browser löschen?",
  videoTitle: "Einführungsvideo",

  defaultDomain: {
    project_lead: "Exterieur-Design",
    first_line: "Interieur-Design",
    senior: "Design",
  } satisfies Record<Role, string>,
  roleNames: {
    project_lead: "Projektleitung (ohne Weisungsbefugnis)",
    first_line: "Teamleitung (erste Führungsebene)",
    senior: "Senior Manager (führt Führungskräfte)",
  },
  week: (n: number) => `Woche ${n}`,
  whatWouldYouDo: "Was würdest du tun?",
  yourChoice: "Deine Entscheidung",
  immediateEffects: "Sofort",
  noImmediate: "Noch keine sichtbare Veränderung.",
  continue: "Weiter",
  toDebrief: "Zum Debriefing",
  echoTitle: (week: number) => `Woche ${week} – Was du nicht gesehen hast:`,
  noEcho: "Aus früheren Entscheidungen ist nichts aufgetaucht.",
  capsizedTitle: "Das Boot ist gekentert.",
  capsizedText: "Vertrauen oder Respekt ist auf 2 oder darunter gefallen. Ein gutes Ergebnis hält das Boot nicht über Wasser.",

  valueNames: (roleValueLabel: string): Record<ValueKey, string> => ({
    trust: "Vertrauen",
    respect: "Respekt",
    result: "Ergebnis",
    roleValue: roleValueLabel,
  }),
  valueHints: (roleValueLabel: string): Record<ValueKey, string> => ({
    trust: "Trägt das Wasser das Boot?",
    respect: "Wird dir die Rolle zugestanden?",
    result: "Liefert das Team?",
    roleValue: roleValueLabel,
  }),

  castTitle: "Wer ist wer",
  youAre: (roleName: string, domain: string) => `Du: ${roleName}, ${domain}`,
  involvedNow: "In dieser Entscheidung",
  moreInfo: "Mehr Infos",
  lessInfo: "Weniger Infos",

  debriefTitle: "Debriefing",
  debriefNoGrade: "Es gibt keine Note und keinen einzig richtigen Weg.",
  yourPath: "Dein Weg",
  hiddenArrivedIn: (w: number) => `Verdeckte Folge, aufgetaucht in Woche ${w}`,
  hiddenNeverArrived: (w: number) => `Verdeckte Folge, wäre in Woche ${w} aufgetaucht`,
  research: "Was die Forschung sagt",
  counterPerspective: "Gegenperspektive",
  draftNote: "Entwurf – wird noch geprüft",
  questionForYou: "Frage an dich",
  groupEssential: "Group Essential",
  replay: "Nochmal spielen",
  tryAnotherRole: "Andere Rolle ausprobieren",
  boatLabel: (trust: number, respect: number, result: number, capsized: boolean) =>
    capsized
      ? "Das Boot ist gekentert."
      : `Boot auf dem Wasser. Der Wasserstand zeigt Vertrauen ${trust} von 10, die Wellen zeigen Respekt ${respect} von 10, die Neigung zeigt Ergebnis ${result} im Verhältnis zum Vertrauen.`,
};
