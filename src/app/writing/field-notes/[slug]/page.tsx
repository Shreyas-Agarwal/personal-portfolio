import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { JsonLd } from "@/components/JsonLd";
import { NOTE_MDX_COMPONENTS } from "@/components/sections/notes/mdx";
import { NoteView } from "@/components/sections/notes/NoteView";
import { Comments } from "@/components/shared/Comments";
import { Wrap } from "@/components/ui/sheet-marks";
import { WritingTabs } from "@/components/writing/WritingTabs";
import { getAllFieldNotes, getFieldNote } from "@/lib/field-notes/loader";
import { getNoteStage } from "@/lib/field-notes/stage";
import { openGraph } from "@/lib/og/metadata";
import { getAllPublications } from "@/lib/publication/loader";
import { AUTHOR, absolute } from "@/lib/site";
import { authorRef, breadcrumbs, graph, PERSON_ID } from "@/lib/structured-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllFieldNotes().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const note = getFieldNote(slug);
    const path = `/writing/field-notes/${slug}`;
    return {
      title: note.title,
      description: note.excerpt,
      alternates: { canonical: path },
      openGraph: openGraph({
        card: path,
        alt: note.title,
        type: "article",
        title: note.title,
        description: note.excerpt,
        url: path,
        publishedTime: note.date,
        modifiedTime: note.updated ?? note.date,
        authors: [AUTHOR],
        tags: note.tags,
      }),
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
      <JsonLd
        data={graph(
          {
            "@type": "BlogPosting",
            "@id": `${absolute(`/writing/field-notes/${note.slug}`)}#article`,
            headline: note.title,
            description: note.excerpt,
            datePublished: note.date,
            dateModified: note.updated ?? note.date,
            inLanguage: "en",
            author: authorRef,
            publisher: { "@id": PERSON_ID },
            keywords: note.tags,
            url: absolute(`/writing/field-notes/${note.slug}`),
            mainEntityOfPage: absolute(`/writing/field-notes/${note.slug}`),
            image: absolute(`/og/writing/field-notes/${note.slug}`),
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Writing", path: "/writing" },
            { name: "Field notes", path: "/writing/field-notes" },
            { name: note.title, path: `/writing/field-notes/${note.slug}` },
          ]),
        )}
      />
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
