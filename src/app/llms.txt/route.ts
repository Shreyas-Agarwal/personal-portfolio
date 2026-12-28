import { getAllFieldNotes } from "@/lib/field-notes/loader";
import { getAllArticles, getAllPublications } from "@/lib/publication/loader";
import { absolute, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import { ZUGVOGEL } from "@/lib/zugvogel";

export const dynamic = "force-static";

/** A plain-text map of the site for language models (https://llmstxt.org). */
export function GET() {
  const publications = getAllPublications();
  const articles = getAllArticles();
  const notes = getAllFieldNotes();

  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "Long-form writing on data systems, organizations and architecture. Every publication is a",
    "series of articles; field notes are shorter first observations. Each page is plain,",
    "server-rendered HTML with a canonical URL, and a plain-text version of any article is",
    "available by adding `?view=text`. The complete text of everything below is in",
    `[llms-full.txt](${absolute("/llms-full.txt")}).`,
    "",
    "## Projects",
    "",
    `- [${ZUGVOGEL.title}](${absolute(ZUGVOGEL.path)}): ${ZUGVOGEL.description}`,
    "",
    "## Publications",
    "",
    ...publications.flatMap((p) => {
      const parts = articles.filter((a) => a.publicationId === p.id);
      return [
        `- [${p.title}](${absolute(`/works/publications/${p.id}`)}): ${p.abstract ?? p.subtitle ?? p.type}`,
        ...parts.map(
          (a) => `  - [${a.title}](${absolute(a.url)})${a.description ? `: ${a.description}` : ""}`,
        ),
      ];
    }),
    "",
    "## Field notes",
    "",
    ...notes.map(
      (n) =>
        `- [${n.title}](${absolute(`/writing/field-notes/${n.slug}`)})${n.excerpt ? `: ${n.excerpt}` : ""}`,
    ),
    "",
    "## Feeds and indexes",
    "",
    `- [RSS feed, full text](${absolute("/feed.xml")})`,
    `- [Sitemap](${absolute("/sitemap.xml")})`,
    `- [All writing](${absolute("/writing")})`,
    `- [All articles](${absolute("/writing/articles")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
