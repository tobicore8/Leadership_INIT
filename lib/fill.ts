import type { Role } from "./types";

export interface FillContext {
  domain?: string;
}

export const DEFAULT_DOMAIN: Record<Role, string> = {
  project_lead: "exterior design",
  first_line: "interior design",
  senior: "design",
};

/** Replaces {placeholders} in scenario text. Unknown placeholders are left as-is. */
export function fillText(text: string, role: Role, ctx: FillContext = {}): string {
  const values: Record<string, string> = {
    domain: ctx.domain?.trim() || DEFAULT_DOMAIN[role],
  };
  return text.replace(/\{(\w+)\}/g, (m, key: string) => values[key] ?? m);
}
