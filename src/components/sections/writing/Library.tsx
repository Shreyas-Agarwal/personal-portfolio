import Link from "next/link";
import { formatNoteDate, STAGE_ORDER, STAGES, StageGlyph } from "@/components/sections/notes/stage";
import { Band, Label, Node, SectionRule, Wrap } from "@/components/ui/sheet-marks";
import { Pill, Tag } from "@/components/writing/marks";
import { getAllFieldNotes } from "@/lib/field-notes/loader";
import { getNoteStage } from "@/lib/field-notes/stage";
import type { FieldNoteStage } from "@/lib/field-notes/types";
import { getAllArticles, getAllPublications } from "@/lib/publication/loader";
import { cn } from "@/lib/utils";
import { WRITING_KINDS, type WritingKind } from "@/lib/writing";
import { ProgramBar, programOpacity } from "./DataFigures";
import { FeaturedPublication } from "./FeaturedPublication";
import { LifecycleNarrow, LifecycleWide } from "./LifecycleFigures";
import { articlesOf, countPrograms, countTypes, plural, typeLabel, wordNumber } from "./lib";
import { TypeIcon } from "./TypeIcon";

const GRADIENT: Record<WritingKind, string> = {
  publications: "var(--color-pub-tint)",
  articles: "var(--color-art-tint)",
  "field-notes": "var(--color-note-tint)",
};
const BIG: Record<WritingKind, string> = {
  publications: "text-pub",
  articles: "text-art",
  "field-notes": "text-note",
};

export function Hero() {
  const publications = getAllPublications();
  const articles = getAllArticles();
  const notes = getAllFieldNotes();
  return (
    <section className="pt-[2.2rem] pb-10 sm:pt-12 sm:pb-10 lg:pt-[4.5rem] lg:pb-10">
      <Wrap>
        <div className="mb-[1.6rem] flex items-center gap-[0.8rem]">
          <Node />
          <Label>R-00 · Library</Label>
        </div>
        <h1 className="m-0 max-w-[62rem] font-serif text-[2.6rem] font-normal leading-[1.06] tracking-[-0.01em] sm:text-[3.5rem] sm:leading-[1.05] lg:text-[5rem] lg:leading-[1.03]">
          Notes while I think. <em>Publications</em> when I’m sure.
        </h1>
        <p className="mt-[1.6rem] mb-0 max-w-[46rem] font-serif text-[1.18rem] leading-[1.4] text-ink-2 sm:text-[1.3rem] lg:text-[1.5rem]">
          Field notes are short and unfinished, written while a problem is still open. Publications
          are researched, numbered and revised. The best notes grow into publications, and the
          publications break into articles you can read one at a time.
        </p>
        <div className="label mt-[1.8rem] text-ink">
          {plural(publications.length, "publication")} · {plural(articles.length, "article")} ·{" "}
          {plural(notes.length, "field note")}
        </div>
      </Wrap>
    </section>
  );
}

export function Lifecycle() {
  return (
    <section className="pb-12 lg:pb-14">
      <Wrap>
        <div className="grid gap-8 border border-ink bg-paper p-[1.2rem] sm:p-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-center lg:gap-16 lg:px-[2.4rem] lg:py-8">
          <div>
            <LifecycleWide className="hidden sm:block" />
            <LifecycleNarrow className="mx-auto block max-w-[24rem] sm:hidden" />
          </div>
          <ul className="m-0 grid list-none gap-[1.1rem] p-0">
            {STAGE_ORDER.map((stage) => (
              <li key={stage} className="flex items-start gap-[0.8rem]">
                <span className="pt-1">
                  <StageGlyph stage={stage} size={14} />
                </span>
                <div>
                  <span className="label text-ink">{STAGES[stage].label}</span>
                  <div className="text-[0.95rem] text-ink-2">{STAGES[stage].description}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}

function KindCard({
  kind,
  count,
  blurb,
  cta,
  children,
}: {
  kind: WritingKind;
  count: number;
  blurb: string;
  cta: string;
  children: React.ReactNode;
}) {
  const k = WRITING_KINDS[kind];
  return (
    <Link href={k.href} className="block border border-ink bg-paper hover:bg-paper-2">
      <div className={cn("h-[0.55rem]", k.solid)} />
      <div
        className="px-[1.3rem] pt-[1.6rem] pb-[1.8rem] sm:px-[1.6rem]"
        style={{ background: `linear-gradient(180deg, ${GRADIENT[kind]} 0, transparent 9rem)` }}
      >
        <Pill kind={kind}>{k.label}</Pill>
        <div
          className={cn(
            "mt-[1.1rem] mb-[0.6rem] font-serif text-[3.4rem] leading-none sm:text-[3.8rem] lg:text-[4.2rem]",
            BIG[kind],
          )}
        >
          {count}
        </div>
        <p className="mb-[1.1rem] text-ink-2">{blurb}</p>
        <div className="flex flex-wrap items-center gap-[0.45rem]">{children}</div>
        <div className="label mt-[1.3rem] text-ink">{cta}</div>
      </div>
    </Link>
  );
}

export function ThreeWaysIn() {
  const publications = getAllPublications();
  const articles = getAllArticles();
  const notes = getAllFieldNotes();
  const programs = countPrograms(publications).length;
  const series = new Set(articles.map((a) => a.publicationId)).size;
  const articlePrograms = new Set(articles.map((a) => a.program ?? "")).size;
  const stageCounts: Record<FieldNoteStage, number> = { seed: 0, growing: 0, grown: 0 };
  for (const n of notes) stageCounts[getNoteStage(n)]++;

  return (
    <Band className="pt-4 sm:pt-4 lg:pt-4">
      <Wrap>
        <SectionRule />
        <h2 className="mb-8 font-serif text-[2rem] font-normal leading-[1.12] tracking-[-0.01em] sm:text-[2.2rem] lg:text-[2.6rem]">
          Three ways in
        </h2>
        <div className="grid gap-8 lg:grid-cols-3">
          <KindCard
            kind="publications"
            count={publications.length}
            blurb={`Finished work, filed under ${plural(programs, "research program")}.`}
            cta="Browse the library →"
          >
            {countTypes(publications).map((t) => (
              <Tag key={t.type} className="inline-flex items-center gap-[0.35rem]">
                <TypeIcon type={t.type} size={12} />
                {typeLabel(t.type)} {t.count}
              </Tag>
            ))}
          </KindCard>
          <KindCard
            kind="articles"
            count={articles.length}
            blurb={`The individual files inside the ${plural(series, "series", "series")}, so any one can be read on its own without opening a table of contents.`}
            cta="Browse the articles →"
          >
            <Tag>{plural(series, "series", "series")}</Tag>
            <Tag>{plural(articlePrograms, "research program")}</Tag>
          </KindCard>
          <KindCard
            kind="field-notes"
            count={notes.length}
            blurb="Short, unfinished observations from engineering, product and systems work. Each carries a status: seed, growing or grown."
            cta="Read the notes →"
          >
            <div className="flex flex-wrap items-center gap-[0.9rem]">
              {STAGE_ORDER.map((s) => (
                <span key={s} className="inline-flex items-center gap-[0.35rem] text-[0.9rem]">
                  <StageGlyph stage={s} size={14} />
                  {stageCounts[s]} {STAGES[s].label.toLowerCase()}
                </span>
              ))}
            </div>
          </KindCard>
        </div>
      </Wrap>
    </Band>
  );
}

export function CurrentlyReading() {
  const [latest] = getAllPublications();
  if (!latest) return null;
  const parts = articlesOf(getAllArticles(), latest.id);
  return (
    <Band className="pt-4 sm:pt-4 lg:pt-4">
      <Wrap>
        <SectionRule />
        <FeaturedPublication publication={latest} parts={parts} />
      </Wrap>
    </Band>
  );
}

export function Notebook() {
  const publications = getAllPublications();
  const notes = getAllFieldNotes().slice(0, 3);
  if (notes.length === 0) return null;
  const titleOf = (id: string) => publications.find((p) => p.id === id)?.title;

  return (
    <Band className="pt-4 sm:pt-4 lg:pt-4">
      <Wrap>
        <SectionRule />
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 className="m-0 font-serif text-[2rem] font-normal leading-[1.12] tracking-[-0.01em] sm:text-[2.2rem] lg:text-[2.6rem]">
            From the notebook
          </h2>
          <Link href="/writing/field-notes" className="label text-note hover:text-ink">
            All field notes →
          </Link>
        </div>
        <ul className="m-0 list-none border-t-2 border-ink p-0">
          {notes.map((note) => {
            const stage = getNoteStage(note);
            const grew = note.relatedPublication ? titleOf(note.relatedPublication) : undefined;
            return (
              <li key={note.slug} className="border-b border-ink">
                <Link
                  href={`/writing/field-notes/${note.slug}`}
                  className="grid gap-2 px-[0.6rem] py-6 hover:bg-paper-2 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-x-[1.6rem] sm:gap-y-[0.8rem] lg:grid-cols-[9rem_minmax(0,1fr)_auto] lg:gap-x-[2.2rem]"
                >
                  <div className="flex flex-row flex-wrap items-center gap-x-4 gap-y-1 sm:flex-col sm:items-start sm:gap-[0.45rem]">
                    <span className="label text-ink">{formatNoteDate(note.date)}</span>
                    <span className="label">{note.readingTime}</span>
                    <span className="inline-flex items-center gap-2">
                      <StageGlyph stage={stage} size={14} />
                      <span className={cn("label", STAGES[stage].text)}>{stage}</span>
                    </span>
                  </div>
                  <div>
                    <h3 className="m-0 mb-2 font-serif text-[1.3rem] font-normal leading-[1.22] sm:text-[1.45rem]">
                      {note.title}
                    </h3>
                    {note.excerpt && (
                      <p className="mb-[0.8rem] max-w-[40rem] text-ink-2">{note.excerpt}</p>
                    )}
                    {note.tags.length > 0 && (
                      <div className="flex flex-wrap gap-[0.4rem]">
                        {note.tags.map((t) => (
                          <Tag key={t}>{t}</Tag>
                        ))}
                      </div>
                    )}
                  </div>
                  {grew && (
                    <div className="label inline-flex items-start gap-2 text-pub sm:col-start-2 lg:col-start-auto">
                      <StageGlyph stage="grown" size={14} />
                      Grew into {grew}
                    </div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </Wrap>
    </Band>
  );
}

export function Programs() {
  const publications = getAllPublications();
  const programs = countPrograms(publications);
  if (programs.length === 0) return null;
  return (
    <Band className="pt-4 sm:pt-4 lg:pt-4">
      <Wrap>
        <SectionRule />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <h2 className="m-0 font-serif text-[2rem] font-normal leading-[1.12] tracking-[-0.01em] sm:text-[2.2rem] lg:text-[2.6rem]">
              {wordNumber(publications.length)}{" "}
              {publications.length === 1 ? "publication" : "publications"},{" "}
              {wordNumber(programs.length).toLowerCase()}{" "}
              {programs.length === 1 ? "program" : "programs"}
            </h2>
            <p className="mt-4 mb-0 max-w-[26rem] text-ink-2">
              Each publication is filed under one research program. The bar is one unit per
              publication.
            </p>
          </div>
          <div>
            <ProgramBar publications={publications} width={1000} className="hidden sm:block" />
            <ProgramBar publications={publications} width={350} className="sm:hidden" />
            <ul className="m-0 mt-[1.2rem] grid list-none grid-cols-1 gap-x-[1.6rem] gap-y-[0.7rem] p-0 sm:grid-cols-2 lg:grid-cols-3">
              {programs.map((p, i) => (
                <li key={p.name} className="flex items-center gap-[0.6rem] text-[0.95rem]">
                  <i
                    aria-hidden="true"
                    className="size-[0.9rem] flex-none border border-pub bg-pub"
                    style={{ opacity: programOpacity(i) }}
                  />
                  {p.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Wrap>
    </Band>
  );
}
