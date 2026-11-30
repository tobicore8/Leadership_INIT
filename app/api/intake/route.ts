// AI intake: classifies a job description into one of three roles and extracts context.
// Provider: Gemini if GEMINI_API_KEY is set, else Claude if ANTHROPIC_API_KEY is set,
// else the keyword classifier. Any AI failure also falls back to keywords.
// Job descriptions are not stored or logged.
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { classifyByKeywords, MAX_JOB_TEXT, type IntakeResponse, type IntakeResult } from "@/lib/intake";
import {
  AI_TIMEOUT_MS,
  classifyWithGemini,
  DEFAULT_ANTHROPIC_MODEL,
  LANGUAGE_NAMES,
  modelOutputSchema,
  normalizeModelOutput,
  systemPrompt,
  type ReasonLanguage,
} from "@/lib/intakeAi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function classifyWithClaude(text: string, lang: ReasonLanguage, apiKey: string): Promise<IntakeResult> {
  const client = new Anthropic({ apiKey, timeout: AI_TIMEOUT_MS, maxRetries: 1 });
  const response = await client.messages.parse({
    model: process.env.ANTHROPIC_MODEL || DEFAULT_ANTHROPIC_MODEL,
    max_tokens: 1024,
    system: systemPrompt(lang),
    messages: [{ role: "user", content: `<job_description>\n${text}\n</job_description>` }],
    output_config: { effort: "low", format: zodOutputFormat(modelOutputSchema) },
  });
  if (response.stop_reason !== "end_turn" || !response.parsed_output) {
    throw new Error(`stop_reason=${response.stop_reason}`);
  }
  return normalizeModelOutput(response.parsed_output);
}

export async function POST(req: Request): Promise<Response> {
  let text = "";
  let lang: ReasonLanguage = "en";
  try {
    const body = (await req.json()) as { text?: unknown; locale?: unknown };
    text = typeof body?.text === "string" ? body.text : "";
    if (typeof body?.locale === "string" && body.locale in LANGUAGE_NAMES) lang = body.locale as ReasonLanguage;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  text = text.slice(0, MAX_JOB_TEXT).trim();
  if (!text) return Response.json({ error: "Missing text" }, { status: 400 });

  const fallback = (): Response => Response.json({ ...classifyByKeywords(text), source: "keywords" } satisfies IntakeResponse);
  const geminiKey = process.env.GEMINI_API_KEY;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  if (!geminiKey && !anthropicKey) return fallback();

  try {
    const result = geminiKey
      ? await classifyWithGemini(text, lang, { apiKey: geminiKey, model: process.env.GEMINI_MODEL })
      : await classifyWithClaude(text, lang, anthropicKey!);
    return Response.json({ ...result, source: "ai" } satisfies IntakeResponse);
  } catch (err) {
    // Log only the error type/status, never the job description.
    console.warn("AI intake failed, using keyword fallback:", err instanceof Error ? `${err.name}: ${err.message.slice(0, 80)}` : "unknown");
    return fallback();
  }
}
