/**
 * Publication route under /projects/publications/[id]/[[...slug]]
 */

import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { JsonLd } from "@/components/JsonLd";
import { FadingScrollContainer } from "@/components/publication/FadingScrollContainer";
import {
  PubA,
  PubBlockquote,
  PubCode,
  PubEm,
  PubH1,
  PubH2,
  PubH3,
  PubH4,
  PubHr,
  PubLi,
  PubOl,
  PubParagraph,
  PubPre,
  PubStrong,
  PubTable,
  PubTbody,
  PubTd,
  PubTh,
  PubThead,
  PubTr,
  PubUl,
} from "@/components/publication/PublicationContent/mdx-primitives";
import {
  PublicationContent,
  publicationComponents,
} from "@/components/publication/PublicationContent/PublicationContent";
import { PublicationDryRead } from "@/components/publication/PublicationDryRead";
import { PublicationFooter } from "@/components/publication/PublicationFooter/PublicationFooter";
import { PublicationHeader } from "@/components/publication/PublicationHeader/PublicationHeader";
import { PublicationLockScreen } from "@/components/publication/PublicationLockScreen/PublicationLockScreen";
import { PublicationMetadata } from "@/components/publication/PublicationMetadata/PublicationMetadata";
import { PublicationShell } from "@/components/publication/PublicationShell/PublicationShell";
import { PublicationSidebar } from "@/components/publication/PublicationSidebar/PublicationSidebar";
import { PublicationTOC } from "@/components/publication/PublicationTOC/PublicationTOC";
import { Comments } from "@/components/shared/Comments";
import { accessCookieName, isValidAccessToken } from "@/lib/publication/access";
import { loadPublicationDocument, resolvePublicationSource } from "@/lib/publication/loader";
import { blocksToPlainText, parsePublicationPlainText } from "@/lib/publication/plain-text";
import { isReaderMode, withPublicationQuery } from "@/lib/publication/query";
import { AUTHOR, absolute } from "@/lib/site";

interface PageProps {
  params: Promise<{ id: string; slug?: string[] }>;
  searchParams: Promise<{ view?: string; sidebar?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id, slug = [] } = await params;
  try {
    const source = resolvePublicationSource(id);
    const doc = await loadPublicationDocument(source, slug);
    const isIndex = slug.length === 0;

    if (doc.manifest.locked || doc.manifest.unlisted) {
      return {
        title: doc.manifest.locked ? "Private" : doc.manifest.title,
        description: doc.manifest.locked ? "This content is private." : undefined,
        robots: { index: false, follow: false },
      };
    }

    const title = isIndex ? doc.manifest.title : `${doc.current.title} — ${doc.manifest.title}`;
    const description = doc.manifest.abstract ?? doc.manifest.subtitle;
    const path = `/works/publications/${id}${slug.length ? `/${slug.join("/")}` : ""}`;
    return {
      title,
      description,
      // ?view=text and ?sidebar=false are the same page: one canonical URL.
      alternates: { canonical: path },
      openGraph: {
        type: "article",
        title,
        description,
        url: path,
        publishedTime: doc.manifest.date,
        authors: [doc.manifest.author ?? AUTHOR],
        tags: doc.manifest.domains,
      },
    };
  } catch (err) {
    console.error("METADATA LOAD ERROR:", err);
    return { title: "Not Found" };
  }
}

const MDX_COMPONENTS = {
  h1: PubH1,
  h2: PubH2,
  h3: PubH3,
  h4: PubH4,
  p: PubParagraph,
  blockquote: PubBlockquote,
  pre: PubPre,
  code: PubCode,
  ul: PubUl,
  ol: PubOl,
  li: PubLi,
  hr: PubHr,
  strong: PubStrong,
  em: PubEm,
  a: PubA,
  table: PubTable,
  thead: PubThead,
  tbody: PubTbody,
  tr: PubTr,
  th: PubTh,
  td: PubTd,
  ...publicationComponents,
} as const;

export default async function ProjectPublicationPage({ params, searchParams }: PageProps) {
  const { id, slug = [] } = await params;
  const { view, sidebar } = await searchParams;
  const readerMode = isReaderMode(sidebar);

  let doc: Awaited<ReturnType<typeof loadPublicationDocument>>;
  const source = resolvePublicationSource(id);
  const basePath = `/works/publications/${id}`;

  try {
    doc = await loadPublicationDocument(source, slug);
  } catch (err) {
    console.error("PAGE LOAD ERROR:", err);
    notFound();
  }

  const { manifest, current, source: mdxSource, toc, prev, next } = doc;

  if (manifest.locked) {
    const store = await cookies();
    const token = store.get(accessCookieName(id))?.value;
    if (!isValidAccessToken(id, token)) {
      return <PublicationLockScreen id={id} title={manifest.title} />;
    }
  }

  const currentPath = current.href ? `${basePath}/${current.href}` : basePath;
  const blocks = parsePublicationPlainText(mdxSource);
  const plainText = blocksToPlainText(blocks);

  if (view === "text") {
    return (
      <PublicationDryRead
        manifest={manifest}
        current={current}
        basePath={basePath}
        currentPath={currentPath}
        blocks={blocks}
        plainText={plainText}
        readerMode={readerMode}
      />
    );
  }

  const { content } = await compileMDX({
    source: mdxSource,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkMath],
        rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: "wrap" }], rehypeKatex],
      },
    },
    components: MDX_COMPONENTS,
  });

  const isIndexPage = slug.length === 0;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": isIndexPage ? "Article" : "TechArticle",
    headline: isIndexPage ? manifest.title : `${current.title} — ${manifest.title}`,
    description: manifest.abstract ?? manifest.subtitle,
    datePublished: manifest.date,
    dateModified: manifest.date,
    author: { "@type": "Person", name: manifest.author ?? AUTHOR },
    keywords: manifest.domains,
    url: absolute(currentPath),
    mainEntityOfPage: absolute(currentPath),
    isPartOf: isIndexPage
      ? undefined
      : { "@type": "CreativeWorkSeries", name: manifest.title, url: absolute(basePath) },
  };

  return (
    <PublicationShell
      readerMode={readerMode}
      active={slug.length === 0 ? "publications" : "articles"}
      sidebar={
        readerMode ? null : (
          <PublicationSidebar
            manifest={manifest}
            activeHref={current.href ?? ""}
            basePath={basePath}
          />
        )
      }
      document={
        <>
          <JsonLd data={jsonLd} />
          <div id="publication-pdf-source">
            <PublicationHeader
              manifest={manifest}
              current={current}
              basePath={basePath}
              dryReadHref={withPublicationQuery(currentPath, {
                readerMode,
                extra: { view: "text" },
              })}
              plainText={plainText}
              pdfTargetId="publication-pdf-source"
            />

            <PublicationContent>{content}</PublicationContent>
          </div>

          <div className="print:hidden">
            <PublicationFooter
              prev={prev}
              next={next}
              basePath={basePath}
              readerMode={readerMode}
            />

            <Comments
              term={`publications/${id}${slug.length ? `/${slug.join("/")}` : ""}`}
              className="mt-14 border-t-2 border-ink pt-5"
            />
          </div>
        </>
      }
      rightRail={
        <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)]">
          <FadingScrollContainer className="pb-6 lg:max-h-[calc(100vh-8rem)]" fadeHeight={26}>
            <PublicationMetadata
              manifest={manifest}
              currentPath={currentPath}
              partTitle={slug.length === 0 ? undefined : current.title}
            />
            <PublicationTOC headings={toc} />
          </FadingScrollContainer>
        </div>
      }
    />
  );
}
