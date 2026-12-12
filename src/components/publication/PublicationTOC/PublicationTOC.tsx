"use client";

/**
 * PublicationTOC — sticky right-column table of contents
 *
 * - Tracks active heading via IntersectionObserver
 * - Smooth scrolls on click
 * - Nested H3/H4 with indentation
 * - Deep-link support (updates URL hash without hard navigation)
 * - Stays visually quiet until a section is active
 */

import { useEffect, useState } from "react";
import type { TocHeading } from "@/lib/publication/types";

interface PublicationTOCProps {
  headings: TocHeading[];
}

export function PublicationTOC({ headings }: PublicationTOCProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      // Trigger slightly below the top so the item activates
      // just as the heading enters the reading area.
      { rootMargin: "-96px 0% -70% 0%", threshold: 0 },
    );

    for (const heading of headings) {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  function handleClick(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(id);
    // Update the URL hash without triggering a navigation
    history.replaceState(null, "", `#${id}`);
  }

  if (headings.length === 0) return null;

  let n = 0;

  return (
    <nav aria-label="Table of contents" className="mt-6 w-full">
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink">
        On this page
      </span>
      <ol className="mt-2 border-t-2 border-ink" aria-label="Document headings">
        {headings.map((heading) => {
          const isActive = heading.id === activeId;
          const top = heading.level <= 2;
          if (top) n += 1;
          const indent = heading.level === 3 ? "pl-5" : heading.level === 4 ? "pl-9" : "";
          return (
            <li key={heading.id}>
              <button
                type="button"
                onClick={() => handleClick(heading.id)}
                aria-current={isActive ? "location" : undefined}
                className={`flex w-full gap-[0.7rem] border-b border-[#d8d3c6] py-2 text-left text-[0.95rem] leading-snug hover:text-pub ${indent} ${
                  isActive ? "text-pub" : "text-ink"
                }`}
              >
                <span className="font-mono text-[0.72rem] leading-[1.6] text-pub">
                  {top ? String(n).padStart(2, "0") : "·"}
                </span>
                <span>{heading.text}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
