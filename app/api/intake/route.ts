// AI intake: classifies a job description into one of three roles and extracts context.
// The model only classifies; it never computes consequences. Any failure falls back to
// the deterministic keyword classifier. Job descriptions are not stored or logged.
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import { classifyByKeywords, intakeSchema, MAX_JOB_TEXT, type IntakeResponse } from "@/lib/intake";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULT_MODEL = "claude-haiku-5-5";
const TIMEOUT_MS = 8000;

// Shape requested from the model (kept simple for structured outputs);
// validated again against the stricter intakeSchema afterwards.
const modelOutputSchema = z.object({
  role: z.enum(["project_lead", "first_line", "senior"]),
  confidence: z.number(),
  reasons: z.array(z.string()),
  context: z.object({
    domain: z.string().nullable(),
    team_size: z.number().nullable(),
    reports_are_managers: z.boolean(),
    stakeholders: z.array(z.string()),
  }),
});

const SYSTEM_PROMPT = `You classify job descriptions for a leadership training simulator.
Choose exactly one role:
- "project_lead": leads a project or initiative without disciplinary authority over the people involved (lateral leadership).
- "first_line": first-level manager with disciplinary responsibility for individual contributors.
- "senior": manages other managers or team leads (leader of leaders).
Return:
- confidence between 0 and 1,
- up to 4 short reasons in English, each quoting or paraphrasing evidence from the text,
- context: domain (the field or department, a short phrase, or null), team_size (number of people led, or null),
  reports_are_managers (true if direct reports lead people themselves), stakeholders (up to 6 key interfaces).
Do not evaluate the person. Do not invent facts that are not in the text.`;

function fallback(text: string): IntakeResponse {
  return { ...classifyByKeywords(text), source: "keywords" };
}

export async function POST(req: Request): Promise<Response> {
  let text = "";
  try {
    const body: unknown = await req.json();
    text = typeof (body as { text?: unknown })?.text === "string" ? (body as { text: string }).text : "";
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  text = text.slice(0, MAX_JOB_TEXT).trim();
  if (!text) return Response.json({ error: "Missing text" }, { status: 400 });

  if (!process.env.ANTHROPIC_API_KEY) return Response.json(fallback(text));

  try {
    const client = new Anthropic({ timeout: TIMEOUT_MS, maxRetries: 1 });
    const response = await client.messages.parse({
      model: process.env.ANTHROPIC_MODEL || DEFAULT_MODEL,
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: `<job_description>\n${text}\n</job_description>` }],
      output_config: { effort: "low", format: zodOutputFormat(modelOutputSchema) },
    });
    if (response.stop_reason !== "end_turn" || !response.parsed_output) throw new Error(`stop_reason=${response.stop_reason}`);

    const out = response.parsed_output;
    const validated = intakeSchema.parse({
      ...out,
      confidence: Math.min(1, Math.max(0, out.confidence)),
      reasons: out.reasons.slice(0, 4),
      context: {
        ...out.context,
        team_size: out.context.team_size === null ? null : Math.round(out.context.team_size),
        stakeholders: out.context.stakeholders.slice(0, 6),
      },
    });
    const result: IntakeResponse = { ...validated, source: "ai" };
    return Response.json(result);
  } catch (err) {
    // Log only the error type, never the job description.
    console.warn("AI intake failed, using keyword fallback:", err instanceof Error ? err.name : "unknown");
    return Response.json(fallback(text));
  }
}
