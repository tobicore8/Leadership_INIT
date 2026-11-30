// English UI strings. Other locales implement the same `Strings` type.
import type { Role, ValueKey } from "../types";

export const en = {
  languageNav: "Language",
  appTitle: "Boot & Wasser",
  proverbOriginal: "水能载舟，亦能覆舟",
  proverb: "Water can carry the boat, but it can also capsize it.",
  proverbGloss: "The team is the water. The leader is the boat.",
  heroLabel: "Chinese proverb",
  whereNow: "Where are you right now?",
  roleCards: {
    project_lead: {
      title: "Project lead without formal authority",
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
  } satisfies Record<Role, { title: string; conflict: string }>,
  noGradeLine: "No grade, no single right answer. Mistakes are allowed.",
  statLine: "58% of new managers receive no training at all.",
  sourcesLabel: "Source",
  statSource: "Gentry, W. A., Logan, P., & Tonidandel, S. (2014). Understanding the leadership challenges of first-time managers. Center for Creative Leadership.",
  continueWhereLeft: "Continue where you left off",
  continueScenario: (title: string, week: number) => `${title} · week ${week}`,
  watchIntroAgain: "Watch the intro again",
  hideIntro: "Hide intro",
  playIntro: "Play intro video",
  welcomeBack: (name?: string) => (name ? `Welcome back, ${name}!` : "Welcome back!"),
  privacyNote: "Your progress is saved only in this browser on this device. Nothing is sent anywhere.",
  pastRuns: "Your past runs",
  runOutcome: { afloat: "Stayed afloat", capsized: "Capsized" },
  openDebrief: "Open debrief",
  deleteData: "Delete my data",
  deleteConfirm: "Delete your name and all saved runs from this browser?",
  videoTitle: "Intro video",

  defaultDomain: {
    project_lead: "exterior design",
    first_line: "interior design",
    senior: "design",
  } satisfies Record<Role, string>,
  roleNames: {
    project_lead: "Project lead (no formal authority)",
    first_line: "First-line team lead",
    senior: "Senior manager (leads leaders)",
  } satisfies Record<Role, string>,
  week: (n: number) => `Week ${n}`,
  whatWouldYouDo: "What would you do?",
  yourChoice: "Your choice",
  immediateEffects: "Immediately",
  noImmediate: "No visible change — yet.",
  continue: "Continue",
  toDebrief: "See debrief",
  echoTitle: (week: number) => `Week ${week} — What you didn't see:`,
  noEcho: "Nothing surfaced from earlier decisions.",
  capsizedTitle: "The boat capsized.",
  capsizedText: "Trust or respect fell to 2 or below. A strong result does not keep the boat afloat.",

  valueNames: (roleValueLabel: string): Record<ValueKey, string> => ({
    trust: "Trust",
    respect: "Respect",
    result: "Result",
    roleValue: roleValueLabel,
  }),
  valueHints: (roleValueLabel: string): Record<ValueKey, string> => ({
    trust: "Does the water carry the boat?",
    respect: "Is the role granted to you?",
    result: "Does the team deliver?",
    roleValue: roleValueLabel,
  }),

  castTitle: "Who's who",
  youAre: (roleName: string, domain: string) => `You: ${roleName}, ${domain}`,
  involvedNow: "In this decision",
  moreInfo: "More info",
  lessInfo: "Less info",

  debriefTitle: "Debrief",
  debriefNoGrade: "There is no grade and no single right path.",
  yourPath: "Your path",
  hiddenArrivedIn: (w: number) => `Hidden effect, surfaced in week ${w}`,
  hiddenNeverArrived: (w: number) => `Hidden effect, would have surfaced in week ${w}`,
  research: "What research says",
  counterPerspective: "Counter-perspective",
  draftNote: "Draft text — under review",
  questionForYou: "A question for you",
  groupEssential: "Group Essential",
  replay: "Replay",
  tryAnotherRole: "Try another role",
  boatLabel: (trust: number, respect: number, result: number, capsized: boolean) =>
    capsized
      ? "The boat has capsized."
      : `Boat on water. Water level shows trust ${trust} of 10, waves show respect ${respect} of 10, tilt shows result ${result} against trust.`,
};

export type Strings = typeof en;
