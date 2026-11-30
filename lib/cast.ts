import type { CastMember, Scenario } from "./types";

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** All words that refer to a cast member: their name plus aliases. */
export function castTerms(member: CastMember): string[] {
  return [member.name, ...(member.aliases ?? [])];
}

function mentions(text: string, term: string): boolean {
  // Unicode-aware word boundaries so "Tomáš" and "Ondřej" match as whole words.
  return new RegExp(`(?<![\\p{L}])${escapeRegExp(term)}(?![\\p{L}])`, "iu").test(text);
}

/** Ids of cast members mentioned in any of the given texts. */
export function involvedCast(cast: readonly CastMember[], texts: readonly string[]): Set<string> {
  const joined = texts.join("\n");
  return new Set(cast.filter((m) => castTerms(m).some((term) => mentions(joined, term))).map((m) => m.id));
}

/** Texts of a scenario as the player sees it before deciding: the situation and all options. */
export function scenarioTexts(sc: Scenario): string[] {
  return [sc.situation, ...sc.options.flatMap((o) => [o.label, o.description ?? ""])];
}
