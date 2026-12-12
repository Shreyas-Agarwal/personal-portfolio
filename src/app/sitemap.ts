import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getAllFieldNotes } from "@/lib/field-notes/loader";
import { getAllArticles, getAllPublications } from "@/lib/publication/loader";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://agarwal.systems";

  // Static routes
  const staticRoutes = [
    "",
    "/about",
    "/works",
    "/works/publications",
    "/writing",
    "/writing/articles",
    "/writing/field-notes",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic publications (/works/publications/[id])
  const publicationRoutes = getAllPublications().map((pub) => ({
    url: `${baseUrl}/works/publications/${pub.id}`,
    lastModified: new Date(pub.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic project/case studies (/works/[id])
  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/works/${project.id}`,
    lastModified: new Date(), // These are defined in code/data
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic individual articles — each chapter within a series
  // (/works/publications/[id]/[...slug])
  const articleRoutes = getAllArticles().map((article) => ({
    url: `${baseUrl}${article.url}`,
    lastModified: new Date(article.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Dynamic field notes (/writing/field-notes/[slug])
  const fieldNoteRoutes = getAllFieldNotes().map((note) => ({
    url: `${baseUrl}/writing/field-notes/${note.slug}`,
    lastModified: new Date(note.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [
    ...staticRoutes,
    ...publicationRoutes,
    ...articleRoutes,
    ...fieldNoteRoutes,
    ...projectRoutes,
  ];
}
