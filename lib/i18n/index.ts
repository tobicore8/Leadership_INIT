// All UI strings live in lib/i18n/<locale>.ts; this module picks one.
import { de } from "./de";
import { en, type Strings } from "./en";
import type { Locale } from "./locales";

export type { Strings } from "./en";
export * from "./locales";

const STRINGS: Record<Locale, Strings> = { en, de };

export function getStrings(locale: Locale): Strings {
  return STRINGS[locale];
}
