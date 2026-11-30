import { getStrings, type Locale } from "./i18n";
import type { Role } from "./types";

export interface FillContext {
  domain?: string;
}

/** Replaces {placeholders} in scenario text. Unknown placeholders are left as-is. */
export function fillText(text: string, role: Role, ctx: FillContext = {}, locale: Locale = "en"): string {
  const values: Record<string, string> = {
    domain: ctx.domain?.trim() || getStrings(locale).defaultDomain[role],
  };
  return text.replace(/\{(\w+)\}/g, (m, key: string) => values[key] ?? m);
}
