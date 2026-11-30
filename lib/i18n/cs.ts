// Czech UI strings (informal "ty", matching the German "du").
import type { Role, ValueKey } from "../types";
import type { Strings } from "./en";

export const cs: Strings = {
  languageNav: "Jazyk",
  appTitle: "Boot & Wasser",
  proverbOriginal: "水能载舟，亦能覆舟",
  proverb: "Voda může loď nést, ale také ji může převrhnout.",
  proverbGloss: "Tým je voda, vedoucí je loď.",
  heroLabel: "Čínské přísloví",
  whereNow: "Kde právě stojíš?",
  roleCards: {
    project_lead: {
      title: "Projektový vedoucí bez formální pravomoci",
      conflict: "Máš něco prosadit, aniž bys mohl/a komukoli cokoli nařídit.",
    },
    first_line: {
      title: "Nový vedoucí týmu",
      conflict: "Včera jsi byl/a součástí týmu, dnes ho vedeš – a stará přátelství se střetávají s tvou rolí.",
    },
    senior: {
      title: "Vedoucí vedoucích",
      conflict: "Tvůj vliv vede přes další vedoucí – a láká tě soupeřit s vlastním týmem.",
    },
  } satisfies Record<Role, { title: string; conflict: string }>,
  noGradeLine: "Žádná známka, žádná jediná správná odpověď. Chyby jsou dovolené.",
  statLine: "58 % nových vedoucích neprojde žádným školením.",
  sourcesLabel: "Zdroj",
  statSource: "Gentry, W. A., Logan, P., & Tonidandel, S. (2014). Understanding the leadership challenges of first-time managers. Center for Creative Leadership.",
  continueWhereLeft: "Pokračuj tam, kde jsi skončil/a",
  continueScenario: (title: string, week: number) => `${title} · týden ${week}`,
  watchIntroAgain: "Přehrát úvod znovu",
  hideIntro: "Skrýt úvod",
  playIntro: "Přehrát úvodní video",
  welcomeBack: (name?: string) => (name ? `Vítej zpět, ${name}!` : "Vítej zpět!"),
  privacyNote: "Tvůj postup se ukládá jen v tomto prohlížeči na tomto zařízení. Nic se nikam neodesílá.",
  pastRuns: "Tvoje předchozí hry",
  runOutcome: { afloat: "Loď zůstala na hladině", capsized: "Loď se převrhla" },
  openDebrief: "Otevřít shrnutí",
  deleteData: "Smazat moje data",
  deleteConfirm: "Smazat tvoje jméno a všechny uložené hry z tohoto prohlížeče?",
  videoTitle: "Úvodní video",

  defaultDomain: {
    project_lead: "exteriérový design",
    first_line: "interiérový design",
    senior: "design",
  } satisfies Record<Role, string>,
  roleNames: {
    project_lead: "Projektový vedoucí (bez formální pravomoci)",
    first_line: "Vedoucí týmu (první úroveň řízení)",
    senior: "Senior manažer (vede vedoucí)",
  },
  week: (n: number) => `Týden ${n}`,
  whatWouldYouDo: "Co bys udělal/a?",
  yourChoice: "Tvoje rozhodnutí",
  immediateEffects: "Okamžitě",
  noImmediate: "Zatím žádná viditelná změna.",
  continue: "Pokračovat",
  toDebrief: "Na shrnutí",
  echoTitle: (week: number) => `Týden ${week} – Co jsi neviděl/a:`,
  noEcho: "Z dřívějších rozhodnutí se nic neobjevilo.",
  capsizedTitle: "Loď se převrhla.",
  capsizedText: "Důvěra nebo respekt klesly na 2 nebo níž. Dobrý výsledek loď nad vodou neudrží.",

  valueNames: (roleValueLabel: string): Record<ValueKey, string> => ({
    trust: "Důvěra",
    respect: "Respekt",
    result: "Výsledek",
    roleValue: roleValueLabel,
  }),
  valueHints: (roleValueLabel: string): Record<ValueKey, string> => ({
    trust: "Nese voda loď?",
    respect: "Přiznávají ti tvou roli?",
    result: "Dodává tým?",
    roleValue: roleValueLabel,
  }),

  castTitle: "Kdo je kdo",
  youAre: (roleName: string, domain: string) => `Ty: ${roleName}, oblast: ${domain}`,
  involvedNow: "V tomto rozhodnutí",
  moreInfo: "Více informací",
  lessInfo: "Méně informací",

  debriefTitle: "Shrnutí",
  debriefNoGrade: "Není tu žádná známka ani jediná správná cesta.",
  yourPath: "Tvoje cesta",
  hiddenArrivedIn: (w: number) => `Skrytý důsledek, objevil se v týdnu ${w}`,
  hiddenNeverArrived: (w: number) => `Skrytý důsledek, objevil by se v týdnu ${w}`,
  research: "Co říká výzkum",
  counterPerspective: "Jiný úhel pohledu",
  draftNote: "Pracovní verze – čeká na kontrolu",
  questionForYou: "Otázka pro tebe",
  groupEssential: "Group Essential",
  replay: "Hrát znovu",
  tryAnotherRole: "Zkusit jinou roli",
  boatLabel: (trust: number, respect: number, result: number, capsized: boolean) =>
    capsized
      ? "Loď se převrhla."
      : `Loď na vodě. Hladina vody ukazuje důvěru ${trust} z 10, vlny ukazují respekt ${respect} z 10, náklon ukazuje výsledek ${result} vůči důvěře.`,
};
