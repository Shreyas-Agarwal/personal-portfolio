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
import { absolute } from "@/lib/site";

/** One piece of public writing, as the feed and the plain-text exports see it. */
export interface CorpusItem {
  title: string;
  url: string;
  date: string;
  updated: string;
  summary?: string;
  categories: string[];
  blocks: PublicationPlainBlock[];
}

/**
 * Every listed publication overview, every article of those publications, and every field
 * note, newest first. Anything that fails to load is skipped rather than breaking the caller.
 */
export async function loadCorpus(): Promise<CorpusItem[]> {
  const items: CorpusItem[] = [];

  for (const pub of getAllPublications()) {
    try {
      const doc = await loadPublicationDocument(resolvePublicationSource(pub.id), []);
      items.push({
        title: pub.title,
        url: absolute(`/works/publications/${pub.id}`),
        date: pub.date,
        updated: pub.updated ?? pub.date,
        summary: pub.abstract ?? pub.subtitle,
        categories: pub.domains ?? [],
        blocks: parsePublicationPlainText(doc.source),
      });
    } catch {
      // A publication whose overview cannot be loaded is simply left out.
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
      const blocks = parsePublicationPlainText(doc.source);
      items.push({
        title: `${article.title} — ${article.publicationTitle}`,
        url: absolute(article.url),
        date: article.date,
        updated: article.updated,
        summary: article.description ?? blocksToPlainText(blocks).slice(0, 280).trim(),
        categories: article.domains,
        blocks,
      });
    } catch {
      // Same: skip anything that fails to load.
    }
  }

  for (const n of getAllFieldNotes()) {
    items.push({
      title: n.title,
      url: absolute(`/writing/field-notes/${n.slug}`),
      date: n.date,
      updated: n.updated ?? n.date,
      summary: n.excerpt,
      categories: n.tags,
      blocks: parsePublicationPlainText(n.source),
    });
  }

  return items.sort((a, b) => (a.date > b.date ? -1 : 1));
}
