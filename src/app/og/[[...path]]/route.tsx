import { notFound } from "next/navigation";
import { getAllFieldNotes } from "@/lib/field-notes/loader";
import { renderCard } from "@/lib/og/card";
import { getAllArticles, getAllPublications } from "@/lib/publication/loader";
import { ZUGVOGEL } from "@/lib/zugvogel";

/**
 * Share-card images, at `/og` plus the path of the page they belong to. All are drawn at
 * build time; an address outside this list is a 404.
 */
export const dynamicParams = false;

interface Card {
  path: string;
  label: string;
  title: string;
}

function cards(): Card[] {
  // Locked publications keep their titles off the public web.
  const publications = getAllPublications().filter((p) => !p.locked);
  const open = new Set(publications.map((p) => p.id));

  return [
    { path: "", label: "Data & Systems Engineer", title: "Shreyas Agarwal" },
    { path: ZUGVOGEL.path, label: "Open source", title: ZUGVOGEL.title },
    ...publications.map((p) => ({
      path: `/works/publications/${p.id}`,
      label: "Publication",
      title: p.title,
    })),
    ...getAllArticles()
      .filter((a) => open.has(a.publicationId))
      .map((a) => ({ path: a.url, label: a.publicationTitle, title: a.title })),
    ...getAllFieldNotes().map((n) => ({
      path: `/writing/field-notes/${n.slug}`,
      label: "Field note",
      title: n.title,
    })),
  ];
}

export function generateStaticParams() {
  return cards().map((c) => ({ path: c.path.split("/").filter(Boolean) }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params;
  const wanted = path.map((segment) => `/${segment}`).join("");
  const card = cards().find((c) => c.path === wanted);
  if (!card) notFound();
  return renderCard(card);
}
