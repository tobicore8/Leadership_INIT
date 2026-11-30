// Server-only: AI classification of a job description (Gemini or Claude).
// The model only classifies and extracts context; it never computes consequences.
import { z } from "zod";
import type { Locale } from "./i18n";
import { intakeSchema, type IntakeResult } from "./intake";

export const AI_TIMEOUT_MS = 8000;
export const DEFAULT_GEMINI_MODEL = "gemini-flash-latest";
export const DEFAULT_ANTHROPIC_MODEL = "claude-haiku-5-5";

const LANGUAGE_NAMES: Record<string, string> = { en: "English", de: "German", cs: "Czech" };
export type ReasonLanguage = Locale;

// Shape requested from the model; validated again against the stricter intakeSchema.
export const modelOutputSchema = z.object({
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
export type ModelOutput = z.infer<typeof modelOutputSchema>;

export function systemPrompt(lang: ReasonLanguage): string {
  return `You classify job descriptions for a leadership training simulator.
The job description may be written in English, German or Czech.
Choose exactly one role:
- "project_lead": leads a project or initiative without disciplinary authority over the people involved (lateral leadership).
- "first_line": first-level manager with disciplinary responsibility for individual contributors.
- "senior": manages other managers or team leads (leader of leaders).
Return:
- confidence between 0 and 1,
- up to 4 short reasons written in ${LANGUAGE_NAMES[lang] ?? "English"}, each quoting or paraphrasing evidence from the text,
- context: domain (the field or department as written in the text, a short phrase, or null), team_size (number of people led, or null),
  reports_are_managers (true if direct reports lead people themselves), stakeholders (up to 6 key interfaces).
Do not evaluate the person. Do not invent facts that are not in the text.`;
}

/** Clamps and trims model output, then validates it against the intake schema. */
export function normalizeModelOutput(raw: unknown): IntakeResult {
  const out = modelOutputSchema.parse(raw);
  return intakeSchema.parse({
    ...out,
    confidence: Math.min(1, Math.max(0, out.confidence)),
    reasons: out.reasons.slice(0, 4),
    context: {
      ...out.context,
      domain: out.context.domain?.trim() ? out.context.domain.trim().slice(0, 80) : null,
      team_size: out.context.team_size === null ? null : Math.round(out.context.team_size),
      stakeholders: out.context.stakeholders.slice(0, 6),
    },
  });
}

// Gemini responseSchema (OpenAPI subset) mirroring modelOutputSchema.
const GEMINI_SCHEMA = {
  type: "OBJECT",
  properties: {
    role: { type: "STRING", enum: ["project_lead", "first_line", "senior"] },
    confidence: { type: "NUMBER" },
    reasons: { type: "ARRAY", items: { type: "STRING" } },
    context: {
      type: "OBJECT",
      properties: {
        domain: { type: "STRING", nullable: true },
        team_size: { type: "INTEGER", nullable: true },
        reports_are_managers: { type: "BOOLEAN" },
        stakeholders: { type: "ARRAY", items: { type: "STRING" } },
      },
      required: ["domain", "team_size", "reports_are_managers", "stakeholders"],
    },
  },
  required: ["role", "confidence", "reasons", "context"],
};

/** Calls the Gemini REST API with plain fetch (no SDK). Throws on any problem. */
export async function classifyWithGemini(
  text: string,
  lang: ReasonLanguage,
  opts: { apiKey: string; model?: string; fetchImpl?: typeof fetch },
): Promise<IntakeResult> {
  const model = opts.model || DEFAULT_GEMINI_MODEL;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const res = await (opts.fetchImpl ?? fetch)(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": opts.apiKey },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt(lang) }] },
      contents: [{ role: "user", parts: [{ text: `<job_description>\n${text}\n</job_description>` }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: GEMINI_SCHEMA,
        temperature: 0,
        maxOutputTokens: 1024,
      },
    }),
    signal: AbortSignal.timeout(AI_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[];
  };
  const candidate = data.candidates?.[0];
  const json = candidate?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  if (!json) throw new Error(`Gemini empty response (${candidate?.finishReason ?? "no candidate"})`);
  return normalizeModelOutput(JSON.parse(json));
}
