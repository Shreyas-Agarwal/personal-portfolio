import { getAllFieldNotes } from "@/lib/field-notes/loader";
import {
  getAllArticles,
  getAllPublications,
  loadPublicationDocument,
  resolvePublicationSource,
} from "@/lib/publication/loader";
import {
  blocksToPlainText,
  type PublicationPlainBlock,
  parsePublicationPlainText,
} from "@/lib/publication/plain-text";
import { AUTHOR, absolute, escapeXml, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

interface Item {
  title: string;
  url: string;
  date: string;
  summary?: string;
  categories: string[];
  html: string;
}

function blocksToHtml(blocks: PublicationPlainBlock[]): string {
  return blocks
    .map((b) => {
      if (b.type === "table") {
        const head = `<tr>${b.headers.map((h) => `<th>${escapeXml(h)}</th>`).join("")}</tr>`;
        const rows = b.rows
          .map((r) => `<tr>${r.map((c) => `<td>${escapeXml(c)}</td>`).join("")}</tr>`)
          .join("");
        return `<table>${head}${rows}</table>`;
      }
      return b.text
        .split(/\n{2,}/)
        .map((para) => para.trim())
        .filter(Boolean)
        .map((para) => `<p>${escapeXml(para).replace(/\n/g, "<br/>")}</p>`)
        .join("");
    })
    .join("");
}

async function publicationItems(): Promise<Item[]> {
  const items: Item[] = [];

  for (const pub of getAllPublications()) {
    const source = resolvePublicationSource(pub.id);
    try {
      const doc = await loadPublicationDocument(source, []);
      items.push({
        title: pub.title,
        url: absolute(`/works/publications/${pub.id}`),
        date: pub.date,
        summary: pub.abstract ?? pub.subtitle,
        categories: pub.domains ?? [],
        html: blocksToHtml(parsePublicationPlainText(doc.source)),
      });
    } catch {
      // A publication whose overview cannot be loaded is simply left out of the feed.
    }
  }

  for (const article of getAllArticles()) {
    const slug = article.url
      .replace(`/works/publications/${article.publicationId}/`, "")
      .split("/");
    try {
      const doc = await loadPublicationDocument(
        resolvePublicationSource(article.publicationId),
        slug,
      );
      items.push({
        title: `${article.title} — ${article.publicationTitle}`,
        url: absolute(article.url),
        date: article.date,
        summary: blocksToPlainText(parsePublicationPlainText(doc.source)).slice(0, 280).trim(),
        categories: article.domains,
        html: blocksToHtml(parsePublicationPlainText(doc.source)),
      });
    } catch {
      // Same: skip anything that fails to load rather than break the whole feed.
    }
  }
  return items;
}

function noteItems(): Item[] {
  return getAllFieldNotes().map((n) => ({
    title: n.title,
    url: absolute(`/writing/field-notes/${n.slug}`),
    date: n.date,
    summary: n.excerpt,
    categories: n.tags,
    html: blocksToHtml(parsePublicationPlainText(n.source)),
  }));
}

export async function GET() {
  const items = [...(await publicationItems()), ...noteItems()].sort((a, b) =>
    a.date > b.date ? -1 : 1,
  );
  const latest = items[0]?.date ?? new Date().toISOString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${escapeXml(SITE_NAME)}: writing</title>
<link>${SITE_URL}/writing</link>
<description>${escapeXml(SITE_DESCRIPTION)}</description>
<language>en</language>
<lastBuildDate>${new Date(latest).toUTCString()}</lastBuildDate>
<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items
  .map(
    (i) => `<item>
<title>${escapeXml(i.title)}</title>
<link>${i.url}</link>
<guid isPermaLink="true">${i.url}</guid>
<pubDate>${new Date(i.date).toUTCString()}</pubDate>
<dc:creator>${escapeXml(AUTHOR)}</dc:creator>
${i.categories.map((c) => `<category>${escapeXml(c)}</category>`).join("")}
${i.summary ? `<description>${escapeXml(i.summary)}</description>` : ""}
<content:encoded><![CDATA[${i.html.replace(/]]>/g, "]]]]><![CDATA[>")}]]></content:encoded>
</item>`,
  )
  .join("\n")}
</channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
