"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Tag } from "@/components/writing/marks";
import type { FieldNoteStage } from "@/lib/field-notes/types";
import { cn } from "@/lib/utils";
import { formatNoteDate, STAGE_ORDER, STAGES, StageGlyph } from "./stage";

export interface NoteListItem {
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  excerpt?: string;
  tags: string[];
  stage: FieldNoteStage;
  /** Publication this note grew into, when it has one that can be resolved. */
  grownInto?: { id: string; title: string };
}

const INDEX_NOTE = "How a note matures";

function MaturityCard() {
  return (
    <section
      aria-label={INDEX_NOTE}
      className="mb-8 border border-note bg-note-tint px-5 py-5 sm:px-6"
    >
      <h2 className="label mb-3 text-note">{INDEX_NOTE}</h2>
      <ul className="grid gap-4">
        {STAGE_ORDER.map((s) => (
          <li key={s} className="flex items-start gap-3">
            <span className="pt-1">
              <StageGlyph stage={s} />
            </span>
            <div>
              <span className="label text-ink">{STAGES[s].label}</span>
              <div className="text-[0.95rem] text-ink-2">{STAGES[s].description}</div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function NotesBrowser({ notes }: { notes: NoteListItem[] }) {
  const [stage, setStage] = useState<FieldNoteStage | null>(null);
  const [tag, setTag] = useState<string | null>(null);

  const stageCounts = useMemo(() => {
    const c: Record<FieldNoteStage, number> = { seed: 0, growing: 0, grown: 0 };
    for (const n of notes) c[n.stage] += 1;
    return c;
  }, [notes]);

  const tags = useMemo(() => {
    const m = new Map<string, number>();
    for (const n of notes) for (const t of n.tags) m.set(t, (m.get(t) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [notes]);

  const filtered = useMemo(
    () => notes.filter((n) => (!stage || n.stage === stage) && (!tag || n.tags.includes(tag))),
    [notes, stage, tag],
  );

  const byYear = useMemo(() => {
    const m = new Map<string, NoteListItem[]>();
    for (const n of filtered) {
      const y = n.date.slice(0, 4);
      m.set(y, [...(m.get(y) ?? []), n]);
    }
    return [...m.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered]);

  const toggleStage = (s: FieldNoteStage) => setStage((cur) => (cur === s ? null : s));
  const toggleTag = (t: string) => setTag((cur) => (cur === t ? null : t));
  const clear = () => {
    setStage(null);
    setTag(null);
  };
  const isAll = !stage && !tag;

  const pillBase =
    "inline-flex min-h-11 items-center gap-2 whitespace-nowrap border px-3 font-mono text-[0.72rem] uppercase tracking-[0.08em] lg:min-h-0";

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-16">
      {/* Filters: pills below desktop, sticky rail on desktop */}
      <nav className="lg:hidden" aria-label="Filter notes">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={clear}
            aria-pressed={isAll}
            className={cn(
              pillBase,
              "border-note",
              isAll ? "bg-note text-paper" : "bg-note-tint text-note",
            )}
          >
            All · {notes.length}
          </button>
          {STAGE_ORDER.filter((s) => stageCounts[s] > 0).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggleStage(s)}
              aria-pressed={stage === s}
              className={cn(
                pillBase,
                s === "grown" ? "border-pub" : "border-note",
                stage === s
                  ? "bg-ink text-paper"
                  : s === "grown"
                    ? "bg-pub-tint text-pub"
                    : "bg-note-tint text-note",
              )}
            >
              {STAGES[s].label.toLowerCase()} {stageCounts[s]}
            </button>
          ))}
          {tags.map(([t, c]) => (
            <button
              key={t}
              type="button"
              onClick={() => toggleTag(t)}
              aria-pressed={tag === t}
              className={cn(
                "inline-flex min-h-11 items-center whitespace-nowrap border px-[0.7rem] text-[0.85rem]",
                tag === t ? "border-ink bg-ink text-paper" : "border-tag-line text-ink-2",
              )}
            >
              {t} {c}
            </button>
          ))}
        </div>
      </nav>

      <aside className="hidden self-start lg:sticky lg:top-28 lg:block" aria-label="Filter notes">
        <button
          type="button"
          onClick={clear}
          aria-pressed={isAll}
          className={cn(
            pillBase,
            "mb-5 border-note",
            isAll ? "bg-note text-paper" : "bg-note-tint text-note",
          )}
        >
          All notes · {notes.length}
        </button>
        <div className="label mb-1 mt-4 text-ink">Status</div>
        {STAGE_ORDER.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => toggleStage(s)}
            aria-pressed={stage === s}
            disabled={stageCounts[s] === 0}
            className={cn(
              "flex w-full items-center justify-between gap-4 border-b border-[#d8d3c6] py-[0.55rem] text-left hover:bg-paper-2 disabled:opacity-50",
              stage === s && "font-medium shadow-[inset_3px_0_0_var(--color-note)] pl-3",
            )}
          >
            <span className="flex items-center gap-2">
              <StageGlyph stage={s} />
              {STAGES[s].label}
            </span>
            <span className="label">{stageCounts[s]}</span>
          </button>
        ))}
        {tags.length > 0 && <div className="label mb-1 mt-7 text-ink">Tags</div>}
        {tags.map(([t, c]) => (
          <button
            key={t}
            type="button"
            onClick={() => toggleTag(t)}
            aria-pressed={tag === t}
            className={cn(
              "flex w-full items-center justify-between gap-4 border-b border-[#d8d3c6] py-2 text-left hover:bg-paper-2",
              tag === t && "font-medium shadow-[inset_3px_0_0_var(--color-note)] pl-3",
            )}
          >
            <span>{t}</span>
            <span className="label">{c}</span>
          </button>
        ))}
      </aside>

      <div>
        <MaturityCard />

        {filtered.length === 0 ? (
          <p className="border border-dashed border-ink-4 p-6 text-ink-3" role="status">
            No notes match that filter yet.{" "}
            <button type="button" onClick={clear} className="underline underline-offset-4">
              Show all notes
            </button>
          </p>
        ) : (
          byYear.map(([year, items]) => (
            <section key={year} aria-label={year} className="mb-10">
              <div className="flex items-baseline justify-between border-b-2 border-ink pb-2">
                <h2 className="font-serif text-[1.6rem] font-normal lg:text-[1.9rem]">{year}</h2>
                <span className="label text-note">{items.length}</span>
              </div>
              <ul>
                {items.map((n) => (
                  <li key={n.slug} className="relative border-b border-ink hover:bg-paper-2">
                    <div className="grid gap-2 px-1 py-6 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-x-8 lg:grid-cols-[9rem_minmax(0,1fr)] lg:px-2 lg:gap-x-9">
                      <div className="flex flex-wrap gap-x-4 gap-y-1 sm:flex-col sm:gap-2">
                        <span className="label">{formatNoteDate(n.date)}</span>
                        <span className="label text-ink-3">{n.readingTime}</span>
                        <span className="flex items-center gap-2">
                          <StageGlyph stage={n.stage} />
                          <span className={cn("label", STAGES[n.stage].text)}>
                            {STAGES[n.stage].label.toLowerCase()}
                          </span>
                        </span>
                      </div>
                      <div>
                        <h3 className="mb-2 font-serif text-[1.35rem] font-normal leading-[1.22] lg:text-[1.7rem]">
                          <Link
                            href={`/writing/field-notes/${n.slug}`}
                            className="after:absolute after:inset-0 after:content-['']"
                          >
                            {n.title}
                          </Link>
                        </h3>
                        {n.excerpt && <p className="mb-3 max-w-[40rem] text-ink-2">{n.excerpt}</p>}
                        {n.tags.length > 0 && (
                          <div className="flex flex-wrap gap-[0.4rem]">
                            {n.tags.map((t) => (
                              <Tag key={t}>{t}</Tag>
                            ))}
                          </div>
                        )}
                        {n.grownInto && (
                          <div className="label mt-3 flex items-center gap-2 text-pub">
                            <StageGlyph stage="grown" size={14} />
                            Grew into {n.grownInto.title}
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
