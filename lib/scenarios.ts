import { z } from "zod";
import type { Role, Scenario } from "./types";
import projectLead from "@/content/scenarios/project_lead.json";
import firstLine from "@/content/scenarios/first_line.json";
import senior from "@/content/scenarios/senior.json";

const effects = z
  .object({
    trust: z.number().int(),
    respect: z.number().int(),
    result: z.number().int(),
    roleValue: z.number().int(),
  })
  .partial()
  .strict();

const option = z.object({
  id: z.string(),
  label: z.string(),
  immediate: effects,
  delayed: z.object({ dueWeek: z.number().int(), effects, echo: z.string() }).optional(),
  flag: z.string().optional(),
});

export const scenarioSchema = z.object({
  id: z.string(),
  role: z.enum(["project_lead", "first_line", "senior"]),
  title: z.string(),
  setup: z.string(),
  roleValueLabel: z.string(),
  cast: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        initials: z.string().min(1).max(3),
        position: z.string(),
        details: z.string().optional(),
        aliases: z.array(z.string()).optional(),
      }),
    )
    .min(1),
  echoesDraft: z.boolean(),
  steps: z.array(
    z.object({
      week: z.number().int(),
      title: z.string(),
      text: z.string(),
      variants: z.array(z.object({ flag: z.string(), text: z.string() })).optional(),
      options: z.array(option).min(2),
    }),
  ),
  debrief: z.object({
    research: z.string(),
    sources: z.array(z.string()).min(1),
    counterPerspective: z.string(),
    counterPerspectiveDraft: z.boolean(),
    question: z.string(),
    groupEssential: z.string(),
  }),
});

export const SCENARIOS: Record<Role, Scenario> = {
  project_lead: scenarioSchema.parse(projectLead),
  first_line: scenarioSchema.parse(firstLine),
  senior: scenarioSchema.parse(senior),
};
