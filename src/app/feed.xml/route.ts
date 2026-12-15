import type { PublicationPlainBlock } from "@/lib/publication/plain-text";
import { AUTHOR, escapeXml, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { type CorpusItem, loadCorpus } from "@/lib/writing-corpus";

export const dynamic = "force-static";

interface Item extends Omit<CorpusItem, "blocks"> {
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

export async function GET() {
  const items: Item[] = (await loadCorpus()).map(({ blocks, ...item }) => ({
    ...item,
    html: blocksToHtml(blocks),
  }));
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
