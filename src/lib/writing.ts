import { getAllFieldNotes } from "@/lib/field-notes/loader";
import { getAllArticles, getAllPublications } from "@/lib/publication/loader";

export { WRITING_KINDS, type WritingKind } from "@/lib/writing-kinds";

/** Totals shown in the tab bar and on the Writing page. */
export function getWritingCounts() {
  return {
    publications: getAllPublications().length,
    articles: getAllArticles().length,
    notes: getAllFieldNotes().length,
  };
}
