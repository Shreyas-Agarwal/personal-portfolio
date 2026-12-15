import type { Metadata } from "next";
import { ArticlesBrowser, type SeriesRow } from "@/components/sections/writing/ArticlesBrowser";
import { IndexHero } from "@/components/sections/writing/IndexHero";
import { plural, programOf } from "@/components/sections/writing/lib";
import { Wrap } from "@/components/ui/sheet-marks";
import { WritingTabs } from "@/components/writing/WritingTabs";
import { openGraph } from "@/lib/og/metadata";
import { getAllArticles, getAllPublications } from "@/lib/publication/loader";

export const metadata: Metadata = {
  alternates: { canonical: "/writing/articles" },
  title: "Data architecture and infrastructure articles",
  description:
    "Every individual article and chapter from every publication series, listed and searchable on its own.",
  openGraph: openGraph({
    url: "/writing/articles",
    title: "Data architecture and infrastructure articles | Shreyas Agarwal",
    description:
      "Every individual article and chapter from every publication series, listed and searchable on its own.",
  }),
};

export default function ArticlesPage() {
  const articles = getAllArticles();
  const series: SeriesRow[] = getAllPublications()
    .map((p) => ({
      id: p.id,
      title: p.title,
      type: p.type,
      date: p.date,
      program: programOf(p),
      domains: p.domains,
      articles: articles
        .filter((a) => a.publicationId === p.id)
        .map((a) => ({ id: a.id, title: a.title, url: a.url, group: a.group })),
    }))
    .filter((s) => s.articles.length > 0);

  const programs = new Set(series.map((s) => s.program)).size;

  return (
    <>
      <WritingTabs active="articles" />
      <IndexHero
        kind="articles"
        code="R-30 · Articles"
        title="Articles"
        lede="Every part of every series as its own page, so no one has to open a table of contents first."
        facts={[
          plural(articles.length, "article"),
          plural(series.length, "series", "series"),
          plural(programs, "research program"),
        ]}
      />
      <section className="pb-16">
        <Wrap>
          <ArticlesBrowser series={series} />
        </Wrap>
      </section>
    </>
  );
}
