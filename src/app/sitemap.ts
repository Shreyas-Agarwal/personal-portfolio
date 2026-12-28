import type { MetadataRoute } from "next";
import { getAllFieldNotes } from "@/lib/field-notes/loader";
import { getAllArticles, getAllPublications } from "@/lib/publication/loader";
import { SITE_URL } from "@/lib/site";
import { ZUGVOGEL } from "@/lib/zugvogel";

/** ISO dates sort lexically, so the latest is the last. */
const latest = (dates: string[]) => [...dates].sort().at(-1) ?? "";

export default function sitemap(): MetadataRoute.Sitemap {
  const publications = getAllPublications();
  const articles = getAllArticles();
  const notes = getAllFieldNotes();

  const lastWritten = latest([
    ...publications.map((p) => p.updated ?? p.date),
    ...notes.map((n) => n.updated ?? n.date),
  ]);
  const lastNote = latest(notes.map((n) => n.updated ?? n.date));

  // A page's lastModified is the date its content last changed, never the build time: a
  // date that changes on every deploy teaches crawlers to ignore it. Pages whose copy has no
  // recorded revision date (home, about, works) carry none.
  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", priority: 1.0 },
    { path: "/about" },
    { path: "/works" },
    { path: ZUGVOGEL.path, lastModified: ZUGVOGEL.updated },
    { path: "/works/publications", lastModified: lastWritten },
    { path: "/writing", lastModified: lastWritten },
    { path: "/writing/articles", lastModified: lastWritten },
    { path: "/writing/field-notes", lastModified: lastNote },
  ].map(({ path, lastModified, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: lastModified ? new Date(lastModified) : undefined,
    changeFrequency: "weekly" as const,
    priority: priority ?? 0.8,
  }));

  const publicationRoutes = publications.map((pub) => ({
    url: `${SITE_URL}/works/publications/${pub.id}`,
    lastModified: new Date(pub.updated ?? pub.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${SITE_URL}${article.url}`,
    lastModified: new Date(article.updated),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const fieldNoteRoutes = notes.map((note) => ({
    url: `${SITE_URL}/writing/field-notes/${note.slug}`,
    lastModified: new Date(note.updated ?? note.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...publicationRoutes, ...articleRoutes, ...fieldNoteRoutes];
}
