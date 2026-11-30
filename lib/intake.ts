// Intake types, schema (KONZEPT.md section 6) and the offline keyword classifier.
import { z } from "zod";
import { getStrings, type Locale } from "./i18n";
import type { Role } from "./types";

export const intakeSchema = z.object({
  role: z.enum(["project_lead", "first_line", "senior"]),
  confidence: z.number().min(0).max(1),
  reasons: z.array(z.string()).max(6),
  context: z.object({
    domain: z.string().max(80).nullable().default(null),
    team_size: z.number().int().min(0).max(100000).nullable().default(null),
    reports_are_managers: z.boolean().default(false),
    stakeholders: z.array(z.string().max(80)).max(8).default([]),
  }),
});

export type IntakeResult = z.infer<typeof intakeSchema>;
export type IntakeSource = "ai" | "keywords";
export type IntakeResponse = IntakeResult & { source: IntakeSource };

export const MAX_JOB_TEXT = 8000;

interface Signal {
  role: Role;
  pattern: RegExp;
  weight: number;
  reason: ReasonKey;
}

export type ReasonKey =
  | "projectTitle"
  | "noAuthority"
  | "crossFunctional"
  | "stakeholders"
  | "steering"
  | "milestones"
  | "lateral"
  | "teamLeadTitle"
  | "disciplinary"
  | "directReports"
  | "leadsTeamOf"
  | "reviews"
  | "supervisor"
  | "headTitle"
  | "managersReport"
  | "leadsLeaders"
  | "succession"
  | "developsManagers";

const SIGNALS: Signal[] = [
  // Project lead (lateral leadership)
  { role: "project_lead", pattern: /\bproject (manager|lead|leader)\b/i, weight: 3, reason: "projectTitle" },
  { role: "project_lead", pattern: /\b(without|no) (disciplinary|formal|line) (responsibility|authority)\b/i, weight: 4, reason: "noAuthority" },
  { role: "project_lead", pattern: /\bcross[- ]functional\b/i, weight: 2, reason: "crossFunctional" },
  { role: "project_lead", pattern: /\bstakeholders?\b/i, weight: 1, reason: "stakeholders" },
  { role: "project_lead", pattern: /\bsteering (committee|board)\b/i, weight: 1, reason: "steering" },
  { role: "project_lead", pattern: /\bmilestones?\b/i, weight: 1, reason: "milestones" },
  { role: "project_lead", pattern: /\blateral(ly)?\b/i, weight: 2, reason: "lateral" },
  // First-line team lead
  { role: "first_line", pattern: /\bteam lead(er)?\b(?!s)/i, weight: 3, reason: "teamLeadTitle" },
  { role: "first_line", pattern: /(?<!(without|no) )\bdisciplinary (responsibility|authority)\b/i, weight: 2, reason: "disciplinary" },
  { role: "first_line", pattern: /\bdirect reports?\b/i, weight: 2, reason: "directReports" },
  { role: "first_line", pattern: /\blead a team of \d+/i, weight: 2, reason: "leadsTeamOf" },
  { role: "first_line", pattern: /\b(performance|annual) reviews?\b/i, weight: 1, reason: "reviews" },
  { role: "first_line", pattern: /\b(supervisor|first[- ]line)\b/i, weight: 2, reason: "supervisor" },
  // Senior manager (leads leaders)
  { role: "senior", pattern: /\bhead of (department|division)\b|\bdepartment head\b/i, weight: 3, reason: "headTitle" },
  { role: "senior", pattern: /\b(team leaders|managers|team leads)\b(?= (report|who report)|.{0,40}\breport)/i, weight: 3, reason: "managersReport" },
  { role: "senior", pattern: /\blead(s|ing)? (\w+ )?(team leaders|managers|team leads|leaders)\b/i, weight: 4, reason: "leadsLeaders" },
  { role: "senior", pattern: /\bsuccession\b/i, weight: 2, reason: "succession" },
  { role: "senior", pattern: /\bdevelop(ing)? (your |the )?(managers|leaders|team leaders)\b/i, weight: 2, reason: "developsManagers" },
  // German
  { role: "project_lead", pattern: /projektleit(er|erin|ung)|projektmanager/i, weight: 3, reason: "projectTitle" },
  { role: "project_lead", pattern: /ohne (disziplinarische|formale|fachliche) (verantwortung|weisungsbefugnis|autorität)/i, weight: 4, reason: "noAuthority" },
  { role: "project_lead", pattern: /bereichsübergreifend|abteilungsübergreifend|crossfunktional/i, weight: 2, reason: "crossFunctional" },
  { role: "project_lead", pattern: /lenkungskreis|steuerkreis|steuerungskreis/i, weight: 1, reason: "steering" },
  { role: "project_lead", pattern: /meilenstein/i, weight: 1, reason: "milestones" },
  { role: "first_line", pattern: /(^|\n)\s*teamleit(er|erin|ung)/i, weight: 3, reason: "teamLeadTitle" },
  { role: "first_line", pattern: /(?<!ohne )disziplinarische (verantwortung|führung)/i, weight: 2, reason: "disciplinary" },
  { role: "first_line", pattern: /direkt berichtend|direkten mitarbeit/i, weight: 2, reason: "directReports" },
  { role: "first_line", pattern: /team von \d+/i, weight: 2, reason: "leadsTeamOf" },
  { role: "first_line", pattern: /mitarbeitergespräch|jahresgespräch|beurteilungsgespräch/i, weight: 1, reason: "reviews" },
  { role: "senior", pattern: /(^|\n)\s*(abteilungs|bereichs|hauptabteilungs)leit/i, weight: 3, reason: "headTitle" },
  { role: "senior", pattern: /(teamleiter|führungskräfte)[^.]{0,30}berichten/i, weight: 3, reason: "managersReport" },
  { role: "senior", pattern: /führ(st|t|en)? (drei |zwei |mehrere |\d+ )?(teamleiter|führungskräfte)|führungskraft von führungskräften/i, weight: 4, reason: "leadsLeaders" },
  { role: "senior", pattern: /nachfolge/i, weight: 2, reason: "succession" },
  { role: "senior", pattern: /(führungskräfte|teamleiter) (zu )?entwickeln|entwickl\w* (deine |der |die )?führungskräfte/i, weight: 2, reason: "developsManagers" },
  // Czech
  { role: "project_lead", pattern: /projektov(ý|á) (manažer|manažerka|vedoucí)|vedoucí projektu/i, weight: 3, reason: "projectTitle" },
  { role: "project_lead", pattern: /bez (disciplinární|formální|přímé) (odpovědnosti|pravomoci|autority|podřízenosti)/i, weight: 4, reason: "noAuthority" },
  { role: "project_lead", pattern: /napříč (útvary|odděleními)|mezioborov/i, weight: 2, reason: "crossFunctional" },
  { role: "project_lead", pattern: /stakeholder/i, weight: 1, reason: "stakeholders" },
  { role: "project_lead", pattern: /řídicí(mu|m)? (výbor|komis)/i, weight: 1, reason: "steering" },
  { role: "project_lead", pattern: /milník/i, weight: 1, reason: "milestones" },
  { role: "project_lead", pattern: /laterál/i, weight: 2, reason: "lateral" },
  { role: "first_line", pattern: /(^|\n)\s*vedoucí (týmu|skupiny)/i, weight: 3, reason: "teamLeadTitle" },
  { role: "first_line", pattern: /(?<!bez )disciplinární (odpovědnost|pravomoc)/i, weight: 2, reason: "disciplinary" },
  { role: "first_line", pattern: /přím(ý|é|ých|ými) podřízen/i, weight: 2, reason: "directReports" },
  { role: "first_line", pattern: /tým(u)? (o )?\d+/i, weight: 2, reason: "leadsTeamOf" },
  { role: "first_line", pattern: /hodnot(i|í)cí (rozhovor|pohovor)/i, weight: 1, reason: "reviews" },
  { role: "senior", pattern: /(^|\n)\s*(vedoucí (oddělení|útvaru|odboru)|ředitel(ka)? (útvaru|oddělení))/i, weight: 3, reason: "headTitle" },
  { role: "senior", pattern: /vedoucí týmů[^.]{0,30}(podléhají|reportují)/i, weight: 3, reason: "managersReport" },
  { role: "senior", pattern: /vedeš (tři |dva |několik |\d+ )?vedoucí|vedoucí vedoucích/i, weight: 4, reason: "leadsLeaders" },
  { role: "senior", pattern: /nástupnictv/i, weight: 2, reason: "succession" },
  { role: "senior", pattern: /rozvíjet (své |svoje )?vedoucí|rozvoj (svých )?vedoucích/i, weight: 2, reason: "developsManagers" },
];

const STAKEHOLDER_TERMS = [
  "engineering",
  "controlling",
  "finance",
  "procurement",
  "model making",
  "production",
  "quality",
  "marketing",
  "sales",
  "IT",
  "HR",
  "suppliers",
  "customers",
  // German
  "Modellbau",
  "Einkauf",
  "Produktion",
  "Qualität",
  "Vertrieb",
  "Lieferanten",
  "Kunden",
];

// Tried in order; the first match wins.
const DOMAIN_PATTERNS: RegExp[] = [
  /\b(?:in|for) (?:the )?((?:[A-Z][\w-]+)(?: [A-Z][\w-]+){0,2})\b/,
  /\b(?:im Bereich|im|in der) ([A-ZÄÖÜ][A-Za-zÄÖÜäöüß]+(?:-[A-ZÄÖÜ][A-Za-zÄÖÜäöüß]+)?)/,
];

const TEAM_SIZE_PATTERNS: RegExp[] = [
  /\bteam of (\d{1,4})\b/i,
  /\b(\d{1,4}) (?:employees|engineers|people|designers|specialists|colleagues)\b/i,
  /\bteam von (\d{1,4})\b/i,
  /\b(\d{1,4}) (?:mitarbeit|ingenieur|designer|beschäftigt|personen|kolleg)/i,
  /tým(?:u)? (?:o )?(\d{1,4})/i,
  /\b(\d{1,4}) (?:zaměstnanc|inženýr|designér|lidí|osob|specialist)/i,
];

function firstMatch(text: string, patterns: readonly RegExp[]): string | null {
  for (const p of patterns) {
    const m = text.match(p);
    if (m?.[1]) return m[1].trim();
  }
  return null;
}

export function extractDomain(text: string): string | null {
  return firstMatch(text, DOMAIN_PATTERNS);
}

export function extractTeamSize(text: string): number | null {
  const n = firstMatch(text, TEAM_SIZE_PATTERNS);
  return n === null ? null : Number(n);
}

export function extractStakeholders(text: string): string[] {
  return STAKEHOLDER_TERMS.filter((term) =>
    new RegExp(`\\b${term}\\b`, term === "IT" || term === "HR" ? "" : "i").test(text),
  );
}

/** Deterministic offline classifier. Used when the AI is unavailable or fails. */
export function classifyByKeywords(text: string, locale: Locale = "en"): IntakeResult {
  const t = getStrings(locale);
  const scores: Record<Role, number> = { project_lead: 0, first_line: 0, senior: 0 };
  const reasons: Record<Role, Set<ReasonKey>> = { project_lead: new Set(), first_line: new Set(), senior: new Set() };
  for (const s of SIGNALS) {
    // Signals in several languages can share a reason; each reason counts once.
    if (!reasons[s.role].has(s.reason) && s.pattern.test(text)) {
      scores[s.role] += s.weight;
      reasons[s.role].add(s.reason);
    }
  }

  const ranked = (Object.keys(scores) as Role[]).sort((a, b) => scores[b] - scores[a]);
  const total = scores.project_lead + scores.first_line + scores.senior;
  const top = ranked[0]!;
  const role: Role = total === 0 ? "project_lead" : top;
  const confidence = total === 0 ? 0.2 : Math.round(Math.min(0.9, scores[role] / total) * 100) / 100;

  return {
    role,
    confidence,
    reasons: total === 0 ? [t.noSignals] : [...reasons[role]].slice(0, 4).map((k) => t.keywordReasons[k]),
    context: {
      domain: extractDomain(text),
      team_size: extractTeamSize(text),
      reports_are_managers: role === "senior",
      stakeholders: extractStakeholders(text),
    },
  };
}
