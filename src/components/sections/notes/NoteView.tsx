import Link from "next/link";
import type { ReactNode } from "react";
import { Pill, Tag } from "@/components/writing/marks";
import type { FieldNote, FieldNoteStage } from "@/lib/field-notes/types";
import { formatNoteDate, STAGES, StageGlyph } from "./stage";

function NavCard({ note, direction }: { note: FieldNote; direction: "prev" | "next" }) {
  const isPrev = direction === "prev";
  return (
    <Link
      href={`/writing/field-notes/${note.slug}`}
      className={`block border border-note bg-note-tint px-5 py-5 hover:bg-[#efd3a0] ${isPrev ? "text-left" : "text-right"}`}
    >
      <span className="label text-note">{isPrev ? "← Previous" : "Next →"}</span>
      <div className="mt-2 font-serif text-[1.2rem] leading-[1.25] lg:text-[1.35rem]">
        {note.title}
      </div>
    </Link>
  );
}

/** Reading layout for one note: facts rail, the note on warm paper, neighbours, and the publication it grew into. */
export function NoteView({
  note,
  stage,
  prev,
  next,
  grownInto,
  children,
  comments,
}: {
  note: FieldNote;
  stage: FieldNoteStage;
  prev?: FieldNote;
  next?: FieldNote;
  grownInto?: { id: string; title: string };
  children: ReactNode;
  comments: ReactNode;
}) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-x-2 gap-y-1">
        <Link href="/writing" className="label text-ink-3 hover:text-ink">
          Writing
        </Link>
        <span aria-hidden="true" className="label text-ink-4">
          /
        </span>
        <Link href="/writing/field-notes" className="label text-ink-3 hover:text-ink">
          Field notes
        </Link>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,6.5fr)_minmax(0,2.5fr)] lg:gap-14">
        <aside className="self-start lg:sticky lg:top-28" aria-label="About this note">
          <div className="border border-note bg-note-tint px-5 py-5">
            <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[0.92rem]">
              <dt className="label">Planted</dt>
              <dd className="m-0">{formatNoteDate(note.date)}</dd>
              <dt className="label">Read</dt>
              <dd className="m-0">{note.readingTime}</dd>
              <dt className="label">Status</dt>
              <dd className="m-0 flex items-center gap-2">
                <StageGlyph stage={stage} />
                <b className="font-medium">{STAGES[stage].label}</b>
              </dd>
              {note.tags.length > 0 && (
                <>
                  <dt className="label">Tags</dt>
                  <dd className="m-0 flex flex-wrap gap-[0.4rem]">
                    {note.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </dd>
                </>
              )}
            </dl>
          </div>
        </aside>

        <article>
          <div className="border border-l-4 border-[#e3cf9f] border-l-note bg-[#fbf3e0] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
            <div className="flex flex-wrap items-center gap-[0.6rem]">
              <Pill kind="field-notes">Field note</Pill>
              <time dateTime={note.date} className="label">
                {formatNoteDate(note.date)}
              </time>
            </div>
            <h1 className="mb-7 mt-4 font-serif text-[2.1rem] font-normal leading-[1.1] tracking-[-0.01em] sm:text-[2.8rem] lg:text-[3.9rem] lg:leading-[1.08]">
              {note.title}
            </h1>
            <div className="font-serif text-[1.1rem] leading-[1.7] text-[#25231f] lg:text-[1.2rem]">
              {children}
            </div>
          </div>

          {(prev || next) && (
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {prev ? (
                <NavCard note={prev} direction="prev" />
              ) : (
                <div className="hidden sm:block" />
              )}
              {next && <NavCard note={next} direction="next" />}
            </div>
          )}

          <div className="mt-12 border-t-2 border-ink pt-5">{comments}</div>
        </article>

        {grownInto && (
          <aside className="self-start lg:sticky lg:top-28" aria-label="Related publication">
            <div className="border border-pub bg-pub-tint px-5 py-5">
              <span className="label text-pub">Grew into</span>
              <Link
                href={`/works/publications/${grownInto.id}`}
                className="mt-3 flex items-start gap-3 font-serif text-[1.2rem] leading-[1.25] underline decoration-pub underline-offset-4 lg:text-[1.3rem]"
              >
                <span className="pt-1">
                  <StageGlyph stage="grown" size={16} />
                </span>
                <span>{grownInto.title}</span>
              </Link>
            </div>
          </aside>
        )}
      </div>
    </>
  );
}
