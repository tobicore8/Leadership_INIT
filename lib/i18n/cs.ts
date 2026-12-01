// Czech UI strings (informal "ty", matching the German "du").
import type { Environment, Level, MetricKey } from "../types";
import type { Strings } from "./en";

export const cs: Strings = {
  languageNav: "Jazyk",
  appTitle: "Leadership INIT",
  proverbOriginal: "水能载舟，亦能覆舟",
  proverb: "Voda může loď nést, ale také ji může převrhnout.",
  proverbGloss: "Tým je voda. Ty jsi loď.", // TODO: native check
  heroLabel: "Čínské přísloví",

  // TODO: native check (new start page)
  heroTitle: "Tvoje první měsíce ve vedoucí roli. Vyzkoušej si je předem.",
  heroText: "Krátké, realistické scénáře. Udělej těžká rozhodnutí dřív, než na ně dojde v práci.",
  heroFacts: "Žádné známky · Bez přihlášení · cca 15 min",
  watchIntro: (duration: string) => `Přehrát úvod (${duration})`,
  whereNow: "Kde pracuješ?",
  // end TODO: native check
  environments: {
    office: "Kancelář a hybrid",
    shopfloor: "Výroba a dílna",
  } satisfies Record<Environment, string>,
  roleCards: {
    office: {
      no_authority: {
        title: "Projektový manažer bez formální pravomoci",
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
    },
    shopfloor: {
      no_authority: {
        title: "Mluvčí týmu (Teamsprecher)",
        conflict: "Jsi na lince nejviditelnější člověk, ale nikomu nemůžeš nic nařídit.",
      },
      first_line: {
        title: "Mistr",
        conflict: "Výkon, kvalita a bezpečnost táhnou různými směry – a celá směna sleduje, jak se rozhodneš.",
      },
      senior: {
        title: "Vedoucí výroby (vede mistry)",
        conflict: "Tvoje priority určují bezpečnostní klima v každé skupině pod tebou.",
      },
    },
  } satisfies Record<Environment, Record<Level, { title: string; conflict: string }>>,
  shopfloorTitlesNote: "Názvy pozic ve výrobě se v jednotlivých závodech liší.",
  playTime: (min: number) => `~${min} min`, // TODO: native check
  playTimeLabel: (min: number) => `asi ${min} minut`, // TODO: native check
  settingNote: "Nordwerk Automotive a program Kestrel jsou smyšlené.",
  continueWhereLeft: "Pokračuj tam, kde jsi skončil/a",
  continueScenario: (title: string, i: number, n: number) => `${title} · scénář ${i} z ${n}`,
  watchIntroAgain: "Přehrát úvod znovu",
  hideIntro: "Skrýt úvod",
  welcomeBack: (name?: string) => (name ? `Vítej zpět, ${name}!` : "Vítej zpět!"),
  privacyNote: "Tvůj postup se ukládá jen v tomto prohlížeči na tomto zařízení. Nic se nikam neodesílá.",
  pastRuns: "Tvoje předchozí hry",
  runOutcome: { afloat: "Loď zůstala na hladině", capsized: "Loď se převrhla" },
  openDebrief: "Otevřít shrnutí",
  deleteData: "Smazat moje data",
  deleteConfirm: "Smazat tvoje jméno a všechny uložené hry z tohoto prohlížeče?",
  videoTitle: "Úvodní video",

  scenarioOf: (i: number, n: number) => `Scénář ${i} z ${n}`,
  competency: "Kompetence",
  whatWouldYouDo: "Co bys udělal/a?",
  energyCost: (n: number) => (n === 0 ? "Bez energie" : `Energie ${n}`),
  notAffordable: "Nedostatek energie",
  autopilot: "Došla ti energie: jedeš na autopilota. Zbývají jen možnosti, které nic nestojí.",
  autopilotFallback: "Na žádnou možnost tu nemáš dost energie. K dispozici jsou jen ty nejméně náročné.",
  yourChoice: "Tvoje rozhodnutí",
  immediateEffects: "Okamžitě",
  noImmediate: "Žádná viditelná změna.",
  whatHappens: "Co se stane",
  earlierDecision: "Kvůli dřívějšímu rozhodnutí",
  research: "Co říká výzkum",
  sources: "Zdroje",
  continue: "Pokračovat",
  toSummary: "Shrnutí kapitoly",
  consequenceTitle: "Od tvého posledního rozhodnutí",
  consequenceDelayed: (when: string) => `Důsledek (${when})`,
  consequenceEnter: "Z dřívějšího rozhodnutí",
  capsizedTitle: "Loď se převrhla.",
  capsizedText: "Tým, Postavení nebo Výsledek klesl na 0. Selhání vedení: kapitola tady končí.",

  metricNames: { team: "Tým", standing: "Postavení", result: "Výsledek" } satisfies Record<MetricKey, string>,
  metricHints: {
    team: "Důvěra, psychologické bezpečí a vnímaná férovost v tvém vlastním týmu.",
    standing: "Tvoje důvěryhodnost směrem nahoru a do stran: šéf, vedení, ostatní manažeři, jiná oddělení, dodavatelé.",
    result: "Dodávka: kvalita, termíny, náklady, milníky programu.",
  } satisfies Record<MetricKey, string>,
  energy: "Energie",
  energyHint: "Čas a pozornost pro tuto kapitolu. Náročnější možnosti stojí víc; na 0 jedeš na autopilota.",

  castTitle: "Kdo je kdo",
  you: "Ty",
  involvedNow: "V tomto rozhodnutí",
  moreInfo: "Více informací",
  lessInfo: "Méně informací",

  // TODO: native check (new in v2.1)
  backToRoles: "← Zpět na role",
  leaveTitle: "Opustit kapitolu?",
  leaveText: "Tvůj postup je uložený na tomto zařízení. Později můžeš pokračovat z úvodní stránky.",
  leave: "Opustit",
  stay: "Zůstat",
  energyWas: (n: number) => `jinak energie ${n}`,
  chartTitle: "Tým, Postavení a Výsledek v průběhu kapitoly",
  chartStart: "Začátek",
  chartAfter: (i: number) => `Po ${i}.`,
  chartTable: "Zobrazit jako tabulku",
  chartPoint: "Okamžik",
  // end TODO: native check
  summaryTitle: "Shrnutí kapitoly",
  leadershipFailure: "Selhání vedení",
  summaryNoGrade: "Není tu žádná známka ani jediná správná cesta. Podívej se, co tě které rozhodnutí stálo – a kdy.",
  yourPath: "Tvoje cesta",
  energyLeft: (n: number) => `Zbývající energie: ${n}`,
  replay: "Hrát kapitolu znovu",
  tryAnotherRole: "Zkusit jinou roli",

  boatLabel: (team: number, standing: number, result: number, capsized: boolean) =>
    capsized
      ? "Loď se převrhla."
      : `Loď na vodě. Hladina vody ukazuje Tým ${team} z 10, vlny ukazují Postavení ${standing} z 10, náklon ukazuje Výsledek ${result} vůči Týmu.`,
};
