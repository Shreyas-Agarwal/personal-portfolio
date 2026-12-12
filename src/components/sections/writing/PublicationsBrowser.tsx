"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Pill, Tag } from "@/components/writing/marks";
import { cn } from "@/lib/utils";
import { countPrograms, countTypes, formatDate, plural, programOf, typeLabel } from "./lib";
import { TypeIcon } from "./TypeIcon";

export type PublicationRow = {
  id: string;
  type: string;
  title: string;
  abstract?: string;
  program?: string;
  date: string;
  domains: string[];
  articleCount: number;
};

function Facet({
  active,
  onClick,
  count,
  children,
}: {
  active: boolean;
  onClick: () => void;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex w-full cursor-pointer items-center justify-between gap-4 border-b border-[#d8d3c6] bg-transparent px-0 py-[0.55rem] text-left text-[0.95rem] hover:text-pub",
        active && "font-semibold text-pub",
      )}
    >
      <span className="flex items-center gap-2">{children}</span>
      <span className="label">{count}</span>
    </button>
  );
}

/** The publication list: filed by research program, with program and document-type filters. */
export function PublicationsBrowser({ publications }: { publications: PublicationRow[] }) {
  const [program, setProgram] = useState<string | null>(null);
  const [type, setType] = useState<string | null>(null);

  const programs = useMemo(() => countPrograms(publications), [publications]);
  const types = useMemo(() => countTypes(publications), [publications]);

  const visible = publications.filter(
    (p) => (!program || programOf(p) === program) && (!type || p.type === type),
  );

  return (
    <div className="grid gap-8 sm:gap-[2.4rem] lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-16">
      <aside className="self-start lg:sticky lg:top-28">
        <button
          type="button"
          onClick={() => {
            setProgram(null);
            setType(null);
          }}
          aria-pressed={!program && !type}
          className="mb-[1.4rem] inline-flex cursor-pointer items-center whitespace-nowrap border border-pub bg-pub-tint px-[0.7rem] py-[0.12rem] font-mono text-[0.7rem] uppercase tracking-[0.08em] text-pub"
        >
          All publications · {publications.length}
        </button>
        <div className="label mt-4 mb-[0.4rem] text-ink">Research program</div>
        {programs.map((p) => (
          <Facet
            key={p.name}
            count={p.count}
            active={program === p.name}
            onClick={() => setProgram(program === p.name ? null : p.name)}
          >
            {p.name}
          </Facet>
        ))}
        <div className="label mt-7 mb-[0.4rem] text-ink">Document type</div>
        {types.map((t) => (
          <Facet
            key={t.type}
            count={t.count}
            active={type === t.type}
            onClick={() => setType(type === t.type ? null : t.type)}
          >
            <TypeIcon type={t.type} />
            {typeLabel(t.type)}
          </Facet>
        ))}
      </aside>

      <div aria-live="polite">
        {programs.map((prog) => {
          const rows = visible.filter((p) => programOf(p) === prog.name);
          if (rows.length === 0) return null;
          return (
            <section key={prog.name} className="mb-[2.6rem]">
              <div className="flex items-baseline justify-between border-b-2 border-ink pb-[0.6rem]">
                <h2 className="m-0 font-serif text-[1.45rem] font-normal sm:text-[1.6rem] lg:text-[1.9rem]">
                  {prog.name}
                </h2>
                <span className="label text-pub">{rows.length}</span>
              </div>
              <ul className="m-0 list-none p-0">
                {rows.map((p) => (
                  <li key={p.id} className="border-b border-ink">
                    <Link
                      href={`/works/publications/${p.id}`}
                      className="grid gap-2 px-[0.6rem] py-6 hover:bg-paper-2 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-x-[1.6rem] sm:gap-y-[0.8rem] lg:grid-cols-[9rem_minmax(0,1fr)_auto] lg:gap-x-[2.2rem]"
                    >
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:flex-col sm:items-start sm:gap-[0.45rem]">
                        <span className="flex items-center gap-2">
                          <TypeIcon type={p.type} size={16} />
                          <span className="label text-pub">{typeLabel(p.type)}</span>
                        </span>
                        <span className="label text-ink">{formatDate(p.date)}</span>
                      </div>
                      <div>
                        <h3 className="m-0 mb-2 font-serif text-[1.3rem] font-normal leading-[1.2] sm:text-[1.45rem] lg:text-[1.6rem]">
                          {p.title}
                        </h3>
                        {p.abstract && (
                          <p className="mb-[0.8rem] max-w-[40rem] text-ink-2">{p.abstract}</p>
                        )}
                        {p.domains.length > 0 && (
                          <div className="flex flex-wrap gap-[0.4rem]">
                            {p.domains.map((d) => (
                              <Tag key={d}>{d}</Tag>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="sm:col-start-2 lg:col-start-auto">
                        {p.articleCount > 0 && (
                          <Pill kind="articles">{plural(p.articleCount, "article")}</Pill>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        {visible.length === 0 && <p className="text-ink-2">No publications match those filters.</p>}
      </div>
    </div>
  );
}
