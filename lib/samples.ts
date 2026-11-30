// Server-only: reads sample job descriptions at build time (page is statically prerendered).
import { readFileSync } from "node:fs";
import path from "node:path";
import type { Role } from "./types";
import { ROLES } from "./types";

export function loadSamples(): Record<Role, string> {
  const dir = path.join(process.cwd(), "content", "samples");
  return Object.fromEntries(
    ROLES.map((r) => [r, readFileSync(path.join(dir, `${r}.txt`), "utf8").trim()]),
  ) as Record<Role, string>;
}
