import { describe, expect, it } from "vitest";
import { classifyByKeywords, intakeSchema } from "./intake";
import { loadSamples } from "./samples";
import { ROLES } from "./types";

const samples = loadSamples();

describe("keyword classifier", () => {
  it.each(ROLES)("classifies the %s sample correctly", (role) => {
    const r = classifyByKeywords(samples.en[role]);
    expect(r.role).toBe(role);
    expect(r.confidence).toBeGreaterThan(0.5);
    expect(r.reasons.length).toBeGreaterThan(0);
    expect(intakeSchema.parse(r)).toEqual(r);
  });

  it("extracts context from the samples", () => {
    expect(classifyByKeywords(samples.en.project_lead).context.domain).toBe("Exterior Design");
    expect(classifyByKeywords(samples.en.first_line).context.team_size).toBe(8);
    expect(classifyByKeywords(samples.en.senior).context.reports_are_managers).toBe(true);
  });

  it("returns low confidence for text without signals", () => {
    const r = classifyByKeywords("We are looking for a friendly colleague.");
    expect(r.confidence).toBeLessThan(0.5);
  });

  it("does not read 'without disciplinary responsibility' as first-line", () => {
    const r = classifyByKeywords("Project lead without disciplinary responsibility.");
    expect(r.role).toBe("project_lead");
  });
});
