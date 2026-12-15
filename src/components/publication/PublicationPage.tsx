/**
 * Renders a publication page. Two routes share it: the static one at
 * /works/publications/[id]/[[...slug]] (no request data), and the live twin that the proxy
 * rewrites to when a request carries a query string or an unlock cookie.
 */

import type { Metadata } from "next";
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
import { openGraph } from "@/lib/og/metadata";
import { isValidAccessToken } from "@/lib/publication/access";
import {
  getAllPublications,
  loadPublicationDocument,
  resolvePublicationSource,
} from "@/lib/publication/loader";
import { blocksToPlainText, parsePublicationPlainText } from "@/lib/publication/plain-text";
import { isReaderMode, withPublicationQuery } from "@/lib/publication/query";
import type { PublicationSection } from "@/lib/publication/types";
import { AUTHOR, absolute } from "@/lib/site";
import { authorRef, breadcrumbs, graph, PERSON_ID } from "@/lib/structured-data";

export interface PublicationPageProps {
  id: string;
  slug?: string[];
  /** `?view=text`, live route only. */
  view?: string;
  /** `?sidebar=false`, live route only. */
  sidebar?: string;
  /** The unlock cookie's value, live route only. */
  accessToken?: string;
}

export async function publicationMetadata(id: string, slug: string[] = []): Promise<Metadata> {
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
    const description =
      (isIndex ? undefined : doc.current.description) ??
      doc.manifest.abstract ??
      doc.manifest.subtitle;
    const path = `/works/publications/${id}${slug.length ? `/${slug.join("/")}` : ""}`;
    return {
      title,
      description,
      // ?view=text and ?sidebar=false are the same page: one canonical URL.
      alternates: { canonical: path },
      openGraph: openGraph({
        card: path,
        alt: title,
        type: "article",
        title,
        description,
        url: path,
        publishedTime: doc.manifest.date,
        modifiedTime: doc.manifest.updated ?? doc.manifest.date,
        authors: [doc.manifest.author ?? AUTHOR],
        tags: doc.manifest.domains,
      }),
    };
  } catch (err) {
    console.error("METADATA LOAD ERROR:", err);
    return { title: "Not Found" };
  }
}

const baseComponents = {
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
  table: PubTable,
  thead: PubThead,
  tbody: PubTbody,
  tr: PubTr,
  th: PubTh,
  td: PubTd,
  ...publicationComponents,
} as const;

/**
 * Relative links in the MDX are written two ways: relative to the publication's directory
 * (`01-ssrf`, `./data/x`) and relative to the page URL (`the-silicon-ceiling`, a sibling
 * publication). Browsers only do the second, so the first would 404. Pick whichever resolves
 * to a real page, preferring the directory reading.
 */
function makeHrefResolver(
  docPath: string,
  isIndex: boolean,
  basePath: string,
  sections: PublicationSection[],
) {
  const flat = (xs: PublicationSection[]): string[] =>
    xs.flatMap((x) => [...(x.href ? [x.href] : []), ...flat(x.children ?? [])]);
  const valid = new Set([basePath, ...flat(sections).map((h) => `${basePath}/${h}`)]);
  for (const pub of getAllPublications()) valid.add(`/works/publications/${pub.id}`);

  const at = (href: string, base: string) => {
    const u = new URL(href, new URL(base, "http://doc.local"));
    return { path: u.pathname.replace(/\/$/, ""), full: `${u.pathname}${u.search}${u.hash}` };
  };

  return (href: string): string => {
    if (/^(https?:|mailto:|tel:|\/|#)/.test(href)) return href;
    const asDirectory = at(href, isIndex ? `${docPath}/` : `${docPath}/../`);
    if (valid.has(asDirectory.path)) return asDirectory.full;
    return at(href, docPath).full;
  };
}

function mdxComponentsFor(resolveHref: (href: string) => string) {
  return {
    ...baseComponents,
    a: (props: React.ComponentProps<typeof PubA>) => <PubA {...props} resolveHref={resolveHref} />,
  };
}

export async function PublicationPage({
  id,
  slug = [],
  view,
  sidebar,
  accessToken,
}: PublicationPageProps) {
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

  if (manifest.locked && !isValidAccessToken(id, accessToken)) {
    return <PublicationLockScreen id={id} title={manifest.title} />;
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
    components: mdxComponentsFor(
      makeHrefResolver(currentPath, slug.length === 0, basePath, manifest.sections),
    ),
  });

  const isIndexPage = slug.length === 0;
  const pageTitle = isIndexPage ? manifest.title : `${current.title} — ${manifest.title}`;
  const jsonLd = graph(
    {
      "@type": isIndexPage ? "Article" : "TechArticle",
      "@id": `${absolute(currentPath)}#article`,
      headline: pageTitle,
      description:
        (isIndexPage ? undefined : current.description) ?? manifest.abstract ?? manifest.subtitle,
      datePublished: manifest.date,
      dateModified: manifest.updated ?? manifest.date,
      inLanguage: "en",
      author:
        manifest.author && manifest.author !== AUTHOR
          ? { "@type": "Person", name: manifest.author }
          : authorRef,
      publisher: { "@id": PERSON_ID },
      keywords: manifest.domains,
      url: absolute(currentPath),
      mainEntityOfPage: absolute(currentPath),
      image: absolute(`/og${currentPath}`),
      isPartOf: isIndexPage
        ? undefined
        : { "@type": "CreativeWorkSeries", name: manifest.title, url: absolute(basePath) },
    },
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Publications", path: "/works/publications" },
      { name: manifest.title, path: basePath },
      ...(isIndexPage ? [] : [{ name: current.title, path: currentPath }]),
    ]),
  );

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
