"use client";

/**
 * PublicationSidebar — the publication's table of parts.
 *
 * Desktop: sticky list beside the document, active row on a blue-tinted bar.
 * Tablet and phone: a floating Contents button opens a paper drawer.
 */

import Link from "next/link";
import { useState } from "react";
import type { PublicationManifest, PublicationSection } from "@/lib/publication/types";
import { cn } from "@/lib/utils";
import { FadingScrollContainer } from "../FadingScrollContainer";

interface PublicationSidebarProps {
  manifest: PublicationManifest;
  /** href of the currently active section */
  activeHref: string;
  /** Base path for all section links, e.g. "/works/publications/desktop-connector" */
  basePath: string;
}

const ROW = "block border-b border-[#d8d3c6] px-[0.8rem] py-3 text-[0.98rem] leading-snug";

function SectionItem({
  section,
  basePath,
  activeHref,
  depth = 0,
  onNavigate,
}: {
  section: PublicationSection;
  basePath: string;
  activeHref: string;
  depth?: number;
  onNavigate?: () => void;
}) {
  const isNavigable = section.href !== undefined;
  const href = !isNavigable ? null : section.href === "" ? basePath : `${basePath}/${section.href}`;
  const isActive = isNavigable && section.href === activeHref;
  const indent = depth === 0 ? "" : depth === 1 ? "pl-6" : "pl-9";

  return (
    <>
      <li>
        {href ? (
          <Link
            href={href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              ROW,
              indent,
              "hover:bg-paper-2",
              isActive && "bg-art-tint shadow-[inset_3px_0_0_var(--color-art)]",
              isActive &&
                section.href === "" &&
                "bg-pub-tint shadow-[inset_3px_0_0_var(--color-pub)]",
            )}
          >
            {section.title}
          </Link>
        ) : (
          <div
            className={cn(
              ROW,
              indent,
              "font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-3",
            )}
          >
            {section.title}
          </div>
        )}
      </li>
      {section.children?.map((child) => (
        <SectionItem
          key={child.id}
          section={child}
          basePath={basePath}
          activeHref={activeHref}
          depth={depth + 1}
          onNavigate={onNavigate}
        />
      ))}
    </>
  );
}

function GroupDivider({ label }: { label: string }) {
  return (
    <li
      aria-hidden="true"
      className="border-b border-[#d8d3c6] bg-paper-2 px-[0.8rem] py-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-3"
    >
      {label}
    </li>
  );
}

export function PublicationSidebar({ manifest, activeHref, basePath }: PublicationSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = (onNavigate?: () => void) => (
    <nav aria-label="Publication navigation">
      <div className="mb-[0.5rem] mt-[1.4rem] font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink">
        {manifest.title}
      </div>
      <ul className="border-t-2 border-ink">
        {manifest.sections.map((section, i) => {
          const prevGroup = i > 0 ? manifest.sections[i - 1].group : undefined;
          const showDivider = section.group && section.group !== prevGroup;
          return (
            <span key={section.id} className="contents">
              {showDivider && section.group && <GroupDivider label={section.group} />}
              <SectionItem
                section={section}
                basePath={basePath}
                activeHref={activeHref}
                onNavigate={onNavigate}
              />
            </span>
          );
        })}
      </ul>
    </nav>
  );

  const backLink = (
    <Link
      href="/works/publications"
      className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-pub hover:underline"
    >
      ← All publications
    </Link>
  );

  return (
    <>
      {/* Desktop: sticky list. `h-[...]` (definite) lets the inner scroller overflow. */}
      <aside aria-label="Publication sidebar" className="hidden lg:block">
        <div className="sticky top-28 flex h-[calc(100vh-8rem)] flex-col">
          {backLink}
          <div className="min-h-0 flex-1">
            <FadingScrollContainer className="pb-6" fadeHeight={26}>
              {nav()}
            </FadingScrollContainer>
          </div>
        </div>
      </aside>

      {/* Tablet and phone: Contents button + drawer */}
      <div className="lg:hidden print:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open publication navigation"
          className="fixed bottom-5 left-5 z-40 flex items-center gap-2 border border-ink bg-paper px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink hover:bg-paper-2"
        >
          <span aria-hidden="true">≡</span>
          <span>Contents</span>
        </button>

        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 flex"
            role="dialog"
            aria-modal="true"
            aria-label="Publication navigation"
          >
            <button
              type="button"
              className="absolute inset-0 bg-ink/40"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation"
            />
            <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col border-r border-ink bg-paper p-6">
              <div className="mb-4 flex items-center justify-between">
                {backLink}
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close"
                  className="px-2 text-ink hover:text-alert"
                >
                  ✕
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">{nav(() => setMobileOpen(false))}</div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
