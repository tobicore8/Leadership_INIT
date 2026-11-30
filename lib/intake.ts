// Intake types, schema (KONZEPT.md section 6) and the offline keyword classifier.
import { z } from "zod";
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
  reason: string;
}

const SIGNALS: Signal[] = [
  // Project lead (lateral leadership)
  { role: "project_lead", pattern: /\bproject (manager|lead|leader)\b/i, weight: 3, reason: "Title is a project role" },
  { role: "project_lead", pattern: /\b(without|no) (disciplinary|formal|line) (responsibility|authority)\b/i, weight: 4, reason: "No disciplinary authority" },
  { role: "project_lead", pattern: /\bcross[- ]functional\b/i, weight: 2, reason: "Cross-functional coordination" },
  { role: "project_lead", pattern: /\bstakeholders?\b/i, weight: 1, reason: "Works through stakeholders" },
  { role: "project_lead", pattern: /\bsteering (committee|board)\b/i, weight: 1, reason: "Reports to a steering committee" },
  { role: "project_lead", pattern: /\bmilestones?\b/i, weight: 1, reason: "Milestone-driven work" },
  { role: "project_lead", pattern: /\blateral(ly)?\b/i, weight: 2, reason: "Lateral leadership" },
  // First-line team lead
  { role: "first_line", pattern: /\bteam lead(er)?\b(?!s)/i, weight: 3, reason: "Title is team lead" },
  { role: "first_line", pattern: /(?<!(without|no) )\bdisciplinary (responsibility|authority)\b/i, weight: 2, reason: "Has disciplinary responsibility" },
  { role: "first_line", pattern: /\bdirect reports?\b/i, weight: 2, reason: "Has direct reports" },
  { role: "first_line", pattern: /\blead a team of \d+/i, weight: 2, reason: "Leads a team of individual contributors" },
  { role: "first_line", pattern: /\b(performance|annual) reviews?\b/i, weight: 1, reason: "Conducts performance reviews" },
  { role: "first_line", pattern: /\b(supervisor|first[- ]line)\b/i, weight: 2, reason: "First-line supervision" },
  // Senior manager (leads leaders)
  { role: "senior", pattern: /\bhead of (department|division)\b|\bdepartment head\b/i, weight: 3, reason: "Title is head of department" },
  { role: "senior", pattern: /\b(team leaders|managers|team leads)\b(?= (report|who report)|.{0,40}\breport)/i, weight: 3, reason: "Managers report to this role" },
  { role: "senior", pattern: /\blead(s|ing)? (\w+ )?(team leaders|managers|team leads|leaders)\b/i, weight: 4, reason: "Leads other leaders" },
  { role: "senior", pattern: /\bsuccession\b/i, weight: 2, reason: "Succession planning" },
  { role: "senior", pattern: /\bdevelop(ing)? (your |the )?(managers|leaders|team leaders)\b/i, weight: 2, reason: "Develops managers" },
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
];

export function extractDomain(text: string): string | null {
  const m = text.match(/\b(?:in|for) (?:the )?((?:[A-Z][\w-]+)(?: [A-Z][\w-]+){0,2})\b/);
  return m?.[1] ?? null;
}

export function extractTeamSize(text: string): number | null {
  const m =
    text.match(/\bteam of (\d{1,4})\b/i) ??
    text.match(/\b(\d{1,4}) (?:employees|engineers|people|designers|specialists|colleagues)\b/i);
  return m?.[1] ? Number(m[1]) : null;
}

export function extractStakeholders(text: string): string[] {
  return STAKEHOLDER_TERMS.filter((term) =>
    new RegExp(`\\b${term}\\b`, term === "IT" || term === "HR" ? "" : "i").test(text),
  );
}

/** Deterministic offline classifier. Used when the AI is unavailable or fails. */
export function classifyByKeywords(text: string): IntakeResult {
  const scores: Record<Role, number> = { project_lead: 0, first_line: 0, senior: 0 };
  const reasons: Record<Role, string[]> = { project_lead: [], first_line: [], senior: [] };
  for (const s of SIGNALS) {
    if (s.pattern.test(text)) {
      scores[s.role] += s.weight;
      reasons[s.role].push(s.reason);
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
    reasons: total === 0 ? ["No clear signals found; please choose the role yourself."] : reasons[role].slice(0, 4),
    context: {
      domain: extractDomain(text),
      team_size: extractTeamSize(text),
      reports_are_managers: role === "senior",
      stakeholders: extractStakeholders(text),
    },
  };
}
