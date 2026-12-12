/**
 * PublicationFooter — previous / next cards at the end of the document.
 */

import Link from "next/link";
import { withPublicationQuery } from "@/lib/publication/query";
import type { PublicationSection } from "@/lib/publication/types";

interface PublicationFooterProps {
  prev?: PublicationSection;
  next?: PublicationSection;
  basePath: string;
  /** Preserve reader mode across Previous/Next. */
  readerMode?: boolean;
}

function NavCard({
  section,
  basePath,
  direction,
  readerMode,
}: {
  section: PublicationSection;
  basePath: string;
  direction: "prev" | "next";
  readerMode: boolean;
}) {
  const path = (section.href ?? "") === "" ? basePath : `${basePath}/${section.href}`;
  const href = withPublicationQuery(path, { readerMode });
  const isPrev = direction === "prev";

  return (
    <Link
      href={href}
      className={`block border border-art bg-art-tint px-[1.4rem] py-5 hover:bg-paper-2 ${
        isPrev ? "text-left" : "text-right"
      }`}
    >
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-art">
        {isPrev ? "← Previous" : "Next →"}
      </span>
      <div className="mt-[0.4rem] font-serif text-[1.35rem] leading-[1.25]">{section.title}</div>
    </Link>
  );
}

export function PublicationFooter({
  prev,
  next,
  basePath,
  readerMode = false,
}: PublicationFooterProps) {
  if (!prev && !next) return null;

  return (
    <footer className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {prev ? (
        <NavCard section={prev} basePath={basePath} direction="prev" readerMode={readerMode} />
      ) : (
        <div />
      )}
      {next && (
        <NavCard section={next} basePath={basePath} direction="next" readerMode={readerMode} />
      )}
    </footer>
  );
}
