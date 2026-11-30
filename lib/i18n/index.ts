// All UI strings live in lib/i18n/<locale>.ts; this module picks one.
import { cs } from "./cs";
import { de } from "./de";
import { en, type Strings } from "./en";
import type { Locale } from "./locales";

export type { Strings } from "./en";
export * from "./locales";

const STRINGS: Record<Locale, Strings> = { en, cs, de };

export function getStrings(locale: Locale): Strings {
  return STRINGS[locale];
}
