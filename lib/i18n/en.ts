// English UI strings. Other locales implement the same `Strings` type.
import type { Environment, Level, MetricKey } from "../types";

export const en = {
  languageNav: "Language",
  appTitle: "Leadership INIT",
  proverbOriginal: "水能载舟，亦能覆舟",
  proverb: "Water can carry the boat, but it can also capsize it.",
  proverbGloss: "The team is the water.\nYou are the boat.",
  heroLabel: "Chinese proverb",
  quote: (s: string) => `“${s}”`,

  // Start page
  heroEyebrow: "A leadership simulator",
  heroTitle: "Your first months as a leader.",
  heroTitleEm: "Practise them first.",
  heroText:
    "Short, realistic situations from real projects and real shifts. Make the tough calls here, before they happen at work, and see what they cost your team.",
  chooseRole: "Choose your role",
  continueButton: (title: string, i: number, n: number) => `Continue · ${title}, situation ${i} of ${n}`,
  watchIntro: "Watch intro",
  metaLine: (min: number, max: number) => `No grades · No login · ${min}–${max} minutes per role`,
  step1: "Step 1",
  step2: "Step 2 · Pick the situation you are in",
  roleNumber: (n: number) => `No. ${n}`,
  situations: (n: number) => (n === 1 ? "1 situation" : `${n} situations`),
  whereNow: "Where do you work?",
  environments: {
    office: "Office & hybrid",
    shopfloor: "Production & shopfloor",
  } satisfies Record<Environment, string>,
  roleCards: {
    office: {
      no_authority: {
        title: "Project manager without formal authority",
        conflict: "You have to get things done without being able to tell anyone what to do.",
      },
      first_line: {
        title: "New team lead",
        conflict: "Yesterday you were one of the team, today you lead it, and old friendships get in the way of the role.",
      },
      senior: {
        title: "Leader of leaders",
        conflict: "Your impact runs through other leaders, and it is tempting to compete with your own team.",
      },
    },
    shopfloor: {
      no_authority: {
        title: "Team coordinator (Teamsprecher)",
        conflict: "You are the most visible person on the line, but you can't tell anyone what to do.",
      },
      first_line: {
        title: "Shift lead (Meister)",
        conflict: "Output, quality and safety pull in different directions, and the whole shift watches how you decide.",
      },
      senior: {
        title: "Production manager (leads Meister)",
        conflict: "Your priorities set the safety climate in every group below you.",
      },
    },
  } satisfies Record<Environment, Record<Level, { title: string; conflict: string }>>,
  chapterTitles: {
    office_project: "Influence without authority",
    office_first: "From peer to lead",
    office_first_2: "Reviews and results",
    office_first_3: "People and HR cases",
    office_senior: "Leading leaders",
    shop_coordinator: "On the line",
    shop_meister: "Running the shift",
    shop_senior: "Leading the Meister",
  } as Record<string, string>,
  chapterCount: (n: number) => `${n} chapters`,
  minutesEach: (min: number, max: number) => (min === max ? `~${min} min each` : `~${min}–${max} min each`),
  chapterNumber: (n: number) => `Chapter ${n}`,
  pickChapter: "Pick a chapter",
  played: "Played",
  nextChapter: "Next",
  shopfloorTitlesNote: "Job titles on the shopfloor differ between plants.",
  playTime: (min: number) => `~${min} min`,
  playTimeLabel: (min: number) => `about ${min} minutes`,
  settingNote: "Nordwerk Automotive and its Kestrel programme are fictional.",
  privacyNote: "Your progress is saved only in this browser on this device. Nothing is sent anywhere.",
  pastRuns: "Your past runs",
  runOutcome: { afloat: "Stayed afloat", capsized: "Capsized" },
  openDebrief: "Open debrief",
  deleteData: "Delete my data",
  deleteConfirm: "Delete your name and all saved runs from this browser?",
  close: "Close",
  videoTitle: "Intro video",

  // Playing
  scenarioOf: (i: number, n: number) => `Scenario ${i} of ${n}`,
  competency: "Competency",
  whatWouldYouDo: "What would you do?",
  energyCost: (n: number) => (n === 0 ? "No energy" : `Energy ${n}`),
  notAffordable: "Not enough energy",
  autopilot: "Out of energy: you are on autopilot. Only the options that cost nothing are left.",
  autopilotFallback: "You don't have enough energy for any option here. Only the least demanding ones are available.",
  yourChoice: "Your choice",
  immediateEffects: "Immediately",
  noImmediate: "No visible change.",
  whatHappens: "What happens",
  earlierDecision: "Because of an earlier decision",
  research: "What research says",
  askYourself: "Ask yourself",
  tryThisMonday: "Try this on Monday",
  sources: "Sources",
  continue: "Continue",
  toSummary: "Chapter debrief",
  consequenceTitle: "Since your last decision",
  consequenceDelayed: (when: string) => `Consequence (${when})`,
  consequenceEnter: "From an earlier decision",
  capsizedTitle: "The boat capsized.",
  capsizedText: "Team, Standing or Result fell to 0. Leadership failure: the chapter ends here.",

  metricNames: { team: "Team", standing: "Standing", result: "Result" } satisfies Record<MetricKey, string>,
  metricHints: {
    team: "Trust, psychological safety and perceived fairness inside your own team.",
    standing: "Your credibility upward and sideways: your boss, executives, peer managers, other departments, suppliers.",
    result: "Delivery: quality, deadlines, cost, programme milestones.",
  } satisfies Record<MetricKey, string>,
  energy: "Energy",
  energyHint: "Time and attention for this chapter. Demanding options cost more; at 0 you are on autopilot.",

  castTitle: "Who's who",
  you: "You",
  involvedNow: "In this decision",
  moreInfo: "More info",
  lessInfo: "Less info",

  backToRoles: "← Back to roles",
  leaveTitle: "Leave this chapter?",
  leaveText: "Your progress is saved on this device. You can continue later from the start page.",
  leave: "Leave",
  stay: "Stay",
  energyWas: (n: number) => `normally Energy ${n}`,
  chartTitle: "Team, Standing and Result over the chapter",
  chartStart: "Start",
  chartAfter: (i: number) => `After ${i}`,
  chartTable: "Show as table",
  chartPoint: "Point",
  // Chapter debrief
  summaryTitle: "Chapter debrief",
  leadershipFailure: "Leadership failure",
  summaryNoGrade: "There is no grade and no single right path. Look at what each choice cost, and when.",
  yourPath: "Your path",
  energyLeft: (n: number) => `Energy left: ${n}`,
  replay: "Play this chapter again",
  tryAnotherRole: "Try another role",

  boatLabel: (team: number, standing: number, result: number, capsized: boolean) =>
    capsized
      ? "The boat has capsized."
      : `Boat on water. Water level shows Team ${team} of 10, waves show Standing ${standing} of 10, tilt shows Result ${result} against Team.`,
};

export type Strings = typeof en;
