import type { Metadata } from "next";
import { type NoteListItem, NotesBrowser } from "@/components/sections/notes/NotesBrowser";
import { NotesHeader } from "@/components/sections/notes/NotesHeader";
import { Wrap } from "@/components/ui/sheet-marks";
import { WritingTabs } from "@/components/writing/WritingTabs";
import { getAllFieldNotes } from "@/lib/field-notes/loader";
import { getNoteStage } from "@/lib/field-notes/stage";
import type { FieldNoteStage } from "@/lib/field-notes/types";
import { openGraph } from "@/lib/og/metadata";
import { getAllPublications } from "@/lib/publication/loader";

export const metadata: Metadata = {
  alternates: { canonical: "/writing/field-notes" },
  title: "Field notes on data and systems work",
  description: "Short, unfinished observations from engineering, product, and systems work.",
  openGraph: openGraph({
    url: "/writing/field-notes",
    title: "Field notes on data and systems work | Shreyas Agarwal",
    description: "Short, unfinished observations from engineering, product, and systems work.",
  }),
};

export default function FieldNotesPage() {
  const notes = getAllFieldNotes();
  const publications = new Map(getAllPublications().map((p) => [p.id, p.title]));

  const items: NoteListItem[] = notes.map((n) => {
    const pubTitle = n.relatedPublication ? publications.get(n.relatedPublication) : undefined;
    return {
      slug: n.slug,
      title: n.title,
      date: n.date,
      readingTime: n.readingTime,
      excerpt: n.excerpt,
      tags: n.tags,
      stage: getNoteStage(n),
      grownInto:
        n.relatedPublication && pubTitle
          ? { id: n.relatedPublication, title: pubTitle }
          : undefined,
    };
  });

  const counts: Record<FieldNoteStage, number> = { seed: 0, growing: 0, grown: 0 };
  for (const n of items) counts[n.stage] += 1;

  const yearList = [...new Set(items.map((n) => n.date.slice(0, 4)))].sort();
  const years =
    yearList.length > 1 ? `${yearList[0]}–${yearList[yearList.length - 1]}` : (yearList[0] ?? "");

  return (
    <>
      <WritingTabs active="field-notes" />
      <Wrap className="pt-9 pb-8 sm:pt-12 lg:pt-[4.5rem]">
        <NotesHeader total={items.length} counts={counts} years={years} />
      </Wrap>
      <Wrap className="pb-16 lg:pb-20">
        <NotesBrowser notes={items} />
      </Wrap>
    </>
  );
}
