// English UI strings. Other locales implement the same `Strings` type.
import type { ReasonKey } from "../intake";
import type { Role, ValueKey } from "../types";

export const en = {
  languageNav: "Language",
  appTitle: "Boot & Wasser",
  proverbOriginal: "水能载舟，亦能覆舟",
  proverb: "Water can carry the boat, but it can also capsize it.",
  proverbGloss: "The team is the water. The leader is the boat.",
  intro:
    "A dilemma simulator for your first weeks in a new leadership role: you decide, and your team answers — some of it only later.",
  start: "Start",

  intakeTitle: "What is your new role?",
  intakeHelp: "Paste a job description. It is only used to pick a scenario and is not stored.",
  intakeLabel: "Job description",
  intakePlaceholder: "Paste a job description here…",
  tryExample: "Try an example:",
  analyze: "Analyze",
  analyzing: "Analyzing…",
  detectedRole: "Detected role",
  confidence: "Confidence",
  reasons: "Why",
  domain: "Domain",
  source: { ai: "Classified by AI", keywords: "Classified by keyword matching (offline)" },
  overrideRole: "Not right? Choose the role yourself:",
  chooseRole: "Or choose the role yourself:",
  play: "Play this scenario",
  keywordReasons: {
    projectTitle: "Title is a project role",
    noAuthority: "No disciplinary authority",
    crossFunctional: "Cross-functional coordination",
    stakeholders: "Works through stakeholders",
    steering: "Reports to a steering committee",
    milestones: "Milestone-driven work",
    lateral: "Lateral leadership",
    teamLeadTitle: "Title is team lead",
    disciplinary: "Has disciplinary responsibility",
    directReports: "Has direct reports",
    leadsTeamOf: "Leads a team of individual contributors",
    reviews: "Conducts performance reviews",
    supervisor: "First-line supervision",
    headTitle: "Title is head of department",
    managersReport: "Managers report to this role",
    leadsLeaders: "Leads other leaders",
    succession: "Succession planning",
    developsManagers: "Develops managers",
  } satisfies Record<ReasonKey, string>,
  noSignals: "No clear signals found; please choose the role yourself.",
  defaultDomain: {
    project_lead: "exterior design",
    first_line: "interior design",
    senior: "design",
  } satisfies Record<Role, string>,
  back: "Back",

  roleNames: {
    project_lead: "Project lead (no formal authority)",
    first_line: "First-line team lead",
    senior: "Senior manager (leads leaders)",
  } satisfies Record<Role, string>,
  sampleLabels: {
    project_lead: "Project lead",
    first_line: "Team lead",
    senior: "Senior manager",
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
