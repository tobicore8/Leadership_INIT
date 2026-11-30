// Server-only: reads sample job descriptions at build time (page is statically prerendered).
import { readFileSync } from "node:fs";
import path from "node:path";
import { LOCALES, type Locale } from "./i18n";
import type { Role } from "./types";
import { ROLES } from "./types";

export type Samples = Record<Locale, Record<Role, string>>;

export function loadSamples(): Samples {
  const dir = path.join(process.cwd(), "content", "samples");
  return Object.fromEntries(
    LOCALES.map((loc) => [
      loc,
      Object.fromEntries(ROLES.map((r) => [r, readFileSync(path.join(dir, loc, `${r}.txt`), "utf8").trim()])),
    ]),
  ) as Samples;
}
