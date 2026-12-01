import type { Strings } from "./i18n";
import { CHAPTERS, chaptersFor } from "./scenarios";

/** "New team lead" for a role with one chapter, "New team lead · Reviews and results" when the role has several. */
export function chapterLabel(t: Strings, chapterId: string): string {
  const def = CHAPTERS.find((c) => c.id === chapterId);
  if (!def) return chapterId;
  const role = t.roleCards[def.environment][def.level].title;
  return chaptersFor(def.environment, def.level).length > 1 ? `${role} · ${t.chapterTitles[def.id] ?? def.id}` : role;
}
