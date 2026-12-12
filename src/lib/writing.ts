import { getAllFieldNotes } from "@/lib/field-notes/loader";
import { getAllArticles, getAllPublications } from "@/lib/publication/loader";

export type WritingKind = "publications" | "articles" | "field-notes";

/** One definition of each kind of writing: its URL, name and colours. */
export const WRITING_KINDS: Record<
  WritingKind,
  {
    href: string;
    label: string;
    singular: string;
    text: string;
    border: string;
    tint: string;
    solid: string;
  }
> = {
  publications: {
    href: "/works/publications",
    label: "Publications",
    singular: "Publication",
    text: "text-pub",
    border: "border-pub",
    tint: "bg-pub-tint",
    solid: "bg-pub",
  },
  articles: {
    href: "/writing/articles",
    label: "Articles",
    singular: "Article",
    text: "text-art",
    border: "border-art",
    tint: "bg-art-tint",
    solid: "bg-art",
  },
  "field-notes": {
    href: "/writing/field-notes",
    label: "Field notes",
    singular: "Field note",
    text: "text-note",
    border: "border-note",
    tint: "bg-note-tint",
    solid: "bg-note",
  },
};

/** Totals shown in the tab bar and on the Writing page. */
export function getWritingCounts() {
  return {
    publications: getAllPublications().length,
    articles: getAllArticles().length,
    notes: getAllFieldNotes().length,
  };
}
