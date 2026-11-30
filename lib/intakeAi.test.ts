import { describe, expect, it, vi } from "vitest";
import { classifyWithGemini, normalizeModelOutput } from "./intakeAi";

const good = {
  role: "senior",
  confidence: 1.4,
  reasons: ["a", "b", "c", "d", "e"],
  context: { domain: " Design ", team_size: 34.6, reports_are_managers: true, stakeholders: ["x"] },
};

function geminiResponse(body: unknown, status = 200) {
  return vi.fn(async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;
}

describe("normalizeModelOutput", () => {
  it("clamps confidence, trims reasons and rounds team size", () => {
    const r = normalizeModelOutput(good);
    expect(r.confidence).toBe(1);
    expect(r.reasons).toHaveLength(4);
    expect(r.context.team_size).toBe(35);
    expect(r.context.domain).toBe("Design");
  });
  it("rejects an unknown role", () => {
    expect(() => normalizeModelOutput({ ...good, role: "ceo" })).toThrow();
  });
});

describe("classifyWithGemini", () => {
  it("parses the JSON text of the first candidate and sends the key as a header", async () => {
    const fetchImpl = geminiResponse({ candidates: [{ content: { parts: [{ text: JSON.stringify(good) }] } }] });
    const r = await classifyWithGemini("job", "en", { apiKey: "k", model: "m", fetchImpl });
    expect(r.role).toBe("senior");
    const [url, init] = (fetchImpl as unknown as ReturnType<typeof vi.fn>).mock.calls[0]!;
    expect(String(url)).toContain("/models/m:generateContent");
    expect((init as RequestInit).headers).toMatchObject({ "x-goog-api-key": "k" });
    expect(String((init as RequestInit).body)).toContain("English");
  });
  it("throws on HTTP errors and empty candidates so the route falls back", async () => {
    await expect(classifyWithGemini("job", "en", { apiKey: "k", fetchImpl: geminiResponse({}, 403) })).rejects.toThrow();
    await expect(classifyWithGemini("job", "en", { apiKey: "k", fetchImpl: geminiResponse({ candidates: [] }) })).rejects.toThrow();
  });
});
