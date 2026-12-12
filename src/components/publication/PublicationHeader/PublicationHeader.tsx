/**
 * PublicationHeader — title block at the top of the document column.
 *
 * Overview: breadcrumb, kind pills, title, subtitle, abstract, stamp.
 * Part: breadcrumb, "Part i of n" pill, title, read actions.
 */

import Link from "next/link";
import { DownloadActions } from "@/components/publication/DownloadActions";
import { Pill } from "@/components/writing/marks";
import type { PublicationManifest, PublicationSection } from "@/lib/publication/types";

interface PublicationHeaderProps {
  manifest: PublicationManifest;
  current: PublicationSection;
  basePath: string;
  dryReadHref: string;
  plainText: string;
  pdfTargetId: string;
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/** Every navigable part of the publication except the overview, in reading order. */
function flattenParts(sections: PublicationSection[]): PublicationSection[] {
  return sections.flatMap((s) => [
    ...(s.href ? [s] : []),
    ...(s.children ? flattenParts(s.children) : []),
  ]);
}

const crumb = "font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-3 hover:text-ink";
const slash = "font-mono text-[0.72rem] text-[#8a857a]";

export function PublicationHeader({
  manifest,
  current,
  basePath,
  dryReadHref,
  plainText,
  pdfTargetId,
}: PublicationHeaderProps) {
  const isIndex = (current.href ?? "") === "";
  const parts = flattenParts(manifest.sections);
  const partIndex = parts.findIndex((p) => p.id === current.id);
  const typeLabel = manifest.type.replace(/-/g, " ");

  return (
    <header className="mb-10">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-x-[0.6rem] gap-y-1"
      >
        <Link href="/writing" className={crumb}>
          Writing
        </Link>
        <span className={slash}>/</span>
        <Link href="/works/publications" className={crumb}>
          Publications
        </Link>
        <span className={slash}>/</span>
        {isIndex ? (
          manifest.program && <span className={crumb}>{manifest.program}</span>
        ) : (
          <>
            <Link href={basePath} className={crumb}>
              {manifest.title}
            </Link>
            <span className={slash}>/</span>
            <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink">
              {current.title}
            </span>
          </>
        )}
      </nav>

      <div className="flex flex-wrap items-center gap-[0.6rem]">
        {isIndex ? (
          <>
            <Pill kind="publications">{typeLabel}</Pill>
            {parts.length > 0 && (
              <Pill kind="publications">
                {parts.length} {parts.length === 1 ? "part" : "parts"}
              </Pill>
            )}
          </>
        ) : (
          <>
            {partIndex >= 0 && (
              <Pill kind="articles">
                Part {partIndex + 1} of {parts.length}
              </Pill>
            )}
            {(manifest.volume || manifest.revision) && (
              <Pill kind="publications">
                {[manifest.volume, manifest.revision].filter(Boolean).join(" · ")}
              </Pill>
            )}
            {manifest.readingTime && (
              <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-3">
                {manifest.readingTime}
              </span>
            )}
          </>
        )}
      </div>

      <h1
        className={`mt-5 mb-4 font-serif font-normal leading-[1.03] tracking-[-0.01em] text-ink ${
          isIndex
            ? "text-[2.4rem] sm:text-[3.2rem] lg:text-[4.4rem]"
            : "text-[2.8rem] sm:text-[4rem] lg:text-[5.6rem]"
        }`}
      >
        {isIndex ? manifest.title : current.title}
      </h1>

      {isIndex && manifest.subtitle && (
        <p className="max-w-[46rem] font-serif text-[1.25rem] leading-[1.4] text-ink-2 lg:text-[1.5rem]">
          {manifest.subtitle}
        </p>
      )}

      {isIndex && manifest.abstract && (
        <div className="mt-8 border-y border-ink py-5">
          <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-pub">
            Abstract
          </span>
          <p className="mt-2 text-[1.08rem] leading-[1.6]">{manifest.abstract}</p>
        </div>
      )}

      {isIndex && (
        <div className="mt-6 inline-block -rotate-[1.5deg] border-2 border-pub px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-pub">
          <div>Published · {formatDate(manifest.date)}</div>
          {(manifest.volume || manifest.revision) && (
            <div>{[manifest.volume, manifest.revision].filter(Boolean).join(" · ")}</div>
          )}
        </div>
      )}

      <div
        data-html2canvas-ignore="true"
        className="mt-6 flex flex-wrap items-center gap-2 print:hidden"
      >
        <Link
          href={dryReadHref}
          className="inline-flex items-center border border-pub bg-pub-tint px-[0.7rem] py-[0.12rem] font-mono text-[0.7rem] uppercase tracking-[0.08em] text-pub hover:bg-paper-2"
        >
          Dry read
        </Link>
        <DownloadActions
          plainText={plainText}
          filenameBase={`${manifest.id}${isIndex ? "" : `-${current.id}`}`}
          pdfTargetId={pdfTargetId}
        />
      </div>
    </header>
  );
}
