"use client";

import Link from "next/link";
import { useState } from "react";
import { Pill, Tag } from "@/components/writing/marks";
import { cn } from "@/lib/utils";
import { formatDate, plural, typeLabel } from "./lib";
import { TypeIcon } from "./TypeIcon";

export type SeriesRow = {
  id: string;
  title: string;
  type: string;
  date: string;
  program: string;
  domains: string[];
  articles: { id: string; title: string; url: string; group?: string }[];
};

/** Articles filed under their series: a card for the series, then its parts in order. */
export function ArticlesBrowser({ series }: { series: SeriesRow[] }) {
  const [active, setActive] = useState<string | null>(null);

  const total = series.reduce((n, s) => n + s.articles.length, 0);
  const programs = new Map<string, SeriesRow[]>();
  for (const s of series) programs.set(s.program, [...(programs.get(s.program) ?? []), s]);
  const programList = [...programs.entries()]
    .map(([name, list]) => ({
      name,
      list: [...list].sort((a, b) => b.articles.length - a.articles.length),
      count: list.reduce((n, s) => n + s.articles.length, 0),
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const visible = active ? series.filter((s) => s.id === active) : series;

  return (
    <div className="grid gap-8 sm:gap-[2.4rem] lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-16">
      <aside className="self-start lg:sticky lg:top-28">
        <button
          type="button"
          onClick={() => setActive(null)}
          aria-pressed={!active}
          className="mb-[1.2rem] inline-flex cursor-pointer items-center whitespace-nowrap border border-art bg-art-tint px-[0.7rem] py-[0.12rem] font-mono text-[0.7rem] uppercase tracking-[0.08em] text-art"
        >
          All articles · {total}
        </button>
        {programList.map((prog, i) => (
          <div key={prog.name}>
            <div className={cn("label mb-[0.4rem] text-ink", i === 0 ? "mt-4" : "mt-[1.6rem]")}>
              {prog.name} · {prog.count}
            </div>
            {prog.list.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(active === s.id ? null : s.id)}
                aria-pressed={active === s.id}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-4 border-b border-[#d8d3c6] bg-transparent px-0 py-[0.55rem] text-left text-[0.95rem] hover:text-art",
                  active === s.id && "font-semibold text-art",
                )}
              >
                <span>{s.title}</span>
                <span className="label">{s.articles.length}</span>
              </button>
            ))}
          </div>
        ))}
      </aside>

      <div aria-live="polite">
        {visible.map((s) => {
          const groups: { name?: string; items: typeof s.articles }[] = [];
          for (const a of s.articles) {
            const last = groups[groups.length - 1];
            if (last && last.name === a.group) last.items.push(a);
            else groups.push({ name: a.group, items: [a] });
          }
          let n = 0;
          return (
            <section key={s.id} className="mb-[3.4rem]">
              <div className="mb-[0.4rem] border border-art bg-art-tint p-[1.3rem] sm:p-[1.6rem] lg:p-8">
                <div className="flex flex-wrap items-center gap-[0.6rem]">
                  <Pill kind="publications">
                    <TypeIcon type={s.type} size={16} />
                    {typeLabel(s.type)}
                  </Pill>
                  <span className="label">{formatDate(s.date)}</span>
                  <span className="label text-art">{plural(s.articles.length, "article")}</span>
                </div>
                <h2 className="mt-[0.8rem] mb-[0.8rem] font-serif text-[1.45rem] font-normal leading-[1.12] tracking-[-0.01em] sm:text-[1.6rem] lg:text-[1.9rem]">
                  {s.title}
                </h2>
                {s.domains.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-[0.4rem]">
                    {s.domains.map((d) => (
                      <Tag key={d}>{d}</Tag>
                    ))}
                  </div>
                )}
                <Link
                  href={`/works/publications/${s.id}`}
                  className="label text-pub hover:text-ink"
                >
                  Open the publication →
                </Link>
              </div>
              {groups.map((g, gi) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: groups are positional within a series
                <div key={gi}>
                  {g.name && (
                    <div className="flex justify-between border-b-2 border-ink px-[0.6rem] pt-[1.4rem] pb-2">
                      <span className="label text-ink">{g.name}</span>
                      <span className="label text-art">{g.items.length}</span>
                    </div>
                  )}
                  <ul className="m-0 list-none p-0">
                    {g.items.map((a) => {
                      n += 1;
                      return (
                        <li key={a.id} className="border-b border-ink">
                          <Link
                            href={a.url}
                            className="grid grid-cols-[2.8rem_minmax(0,1fr)] items-baseline gap-4 px-[0.6rem] py-[0.95rem] hover:bg-paper-2 sm:grid-cols-[3.6rem_minmax(0,1fr)]"
                          >
                            <span className="label text-art">{String(n).padStart(2, "0")}</span>
                            <span className="font-serif text-[1.15rem] leading-[1.25] sm:text-[1.3rem]">
                              {a.title}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </section>
          );
        })}
      </div>
    </div>
  );
}
