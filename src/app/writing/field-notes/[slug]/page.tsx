import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { NOTE_MDX_COMPONENTS } from "@/components/sections/notes/mdx";
import { NoteView } from "@/components/sections/notes/NoteView";
import { Comments } from "@/components/shared/Comments";
import { Wrap } from "@/components/ui/sheet-marks";
import { WritingTabs } from "@/components/writing/WritingTabs";
import { getAllFieldNotes, getFieldNote } from "@/lib/field-notes/loader";
import { getNoteStage } from "@/lib/field-notes/stage";
import { getAllPublications } from "@/lib/publication/loader";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const note = getFieldNote(slug);
    return {
      title: note.title,
      description: note.excerpt,
    };
  } catch {
    return { title: "Not Found" };
  }
}

export default async function FieldNotePage({ params }: PageProps) {
  const { slug } = await params;

  let note: ReturnType<typeof getFieldNote>;
  try {
    note = getFieldNote(slug);
  } catch {
    notFound();
  }

  const notes = getAllFieldNotes();
  const currentIndex = notes.findIndex((n) => n.slug === note.slug);
  // notes are sorted newest-first: prev = older, next = newer
  const prev = currentIndex >= 0 ? notes[currentIndex + 1] : undefined;
  const next = currentIndex > 0 ? notes[currentIndex - 1] : undefined;

  const { content } = await compileMDX({
    source: note.source,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: "wrap" }]],
      },
    },
    components: NOTE_MDX_COMPONENTS,
  });

  const publication = note.relatedPublication
    ? getAllPublications().find((p) => p.id === note.relatedPublication)
    : undefined;

  return (
    <>
      <WritingTabs active="field-notes" />
      <Wrap className="pt-8 pb-16 sm:pt-10 lg:pb-20">
        <NoteView
          note={note}
          stage={getNoteStage(note)}
          prev={prev}
          next={next}
          grownInto={publication ? { id: publication.id, title: publication.title } : undefined}
          comments={<Comments term={`field-notes/${note.slug}`} />}
        >
          {content}
        </NoteView>
      </Wrap>
    </>
  );
}
