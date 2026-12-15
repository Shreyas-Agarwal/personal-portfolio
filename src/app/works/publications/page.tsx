import type { Metadata } from "next";
import { PublicationTimeline } from "@/components/sections/writing/DataFigures";
import { FeaturedPublication } from "@/components/sections/writing/FeaturedPublication";
import { IndexHero } from "@/components/sections/writing/IndexHero";
import { articlesOf, countPrograms, plural } from "@/components/sections/writing/lib";
import {
  type PublicationRow,
  PublicationsBrowser,
} from "@/components/sections/writing/PublicationsBrowser";
import { Label, Wrap } from "@/components/ui/sheet-marks";
import { WritingTabs } from "@/components/writing/WritingTabs";
import { openGraph } from "@/lib/og/metadata";
import { getAllArticles, getAllPublications } from "@/lib/publication/loader";

export const metadata: Metadata = {
  alternates: { canonical: "/works/publications" },
  title: "Publications and engineering case studies",
  description:
    "Engineering case studies, technical specifications, and research notes on data systems, local-first computing, and architecture.",
  openGraph: openGraph({
    url: "/works/publications",
    title: "Publications and engineering case studies | Shreyas Agarwal",
    description: "Case studies, technical specifications, and architectural essays.",
  }),
};

const monthYear = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );

export default function PublicationsPage() {
  const publications = getAllPublications();
  const articles = getAllArticles();
  const [latest] = publications;

  const years = publications.map((p) => new Date(p.date).getUTCFullYear());
  const first = Math.min(...years);
  const last = Math.max(...years);

  const rows: PublicationRow[] = publications.map((p) => ({
    id: p.id,
    type: p.type,
    title: p.title,
    abstract: p.abstract,
    program: p.program,
    date: p.date,
    domains: p.domains,
    articleCount: articlesOf(articles, p.id).length,
  }));

  const oldest = publications[publications.length - 1];

  return (
    <>
      <WritingTabs active="publications" />
      <IndexHero
        kind="publications"
        code="R-10 · Engineering library"
        title="Publications"
        lede="Finished work, filed by research program. A series is made of articles that can each be read on their own."
        facts={[
          plural(publications.length, "publication"),
          plural(countPrograms(publications).length, "research program"),
          first === last ? String(first) : `${first}–${last}`,
        ]}
      />

      {latest && (
        <section className="pb-12">
          <Wrap>
            <FeaturedPublication publication={latest} parts={articlesOf(articles, latest.id)} />
          </Wrap>
        </section>
      )}

      {oldest && publications.length > 1 && (
        <section className="pb-12">
          <Wrap>
            <div className="border-t border-ink pt-[1.4rem]">
              <Label className="mb-4 block text-ink">
                One dot per publication, {monthYear(oldest.date)} to {monthYear(latest.date)}
              </Label>
              <PublicationTimeline
                publications={publications}
                width={1000}
                height={140}
                className="hidden sm:block"
              />
              <PublicationTimeline
                publications={publications}
                width={350}
                height={120}
                className="sm:hidden"
              />
            </div>
          </Wrap>
        </section>
      )}

      <section className="pb-16">
        <Wrap>
          <PublicationsBrowser publications={rows} />
        </Wrap>
      </section>
    </>
  );
}
