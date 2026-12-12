/**
 * PublicationShell — the reading layout under the Writing tab bar.
 *
 * Desktop: sidebar | document | metadata + contents rail (2.4 / 6.2 / 3.2).
 * Tablet and phone: one column; the sidebar becomes a Contents drawer and the
 * rail follows the document.
 *
 * Reader mode (`?sidebar=false`) drops the sidebar column.
 */

import type { ReactNode } from "react";
import { WritingTabs } from "@/components/writing/WritingTabs";
import { cn } from "@/lib/utils";

interface PublicationShellProps {
  sidebar: ReactNode;
  document: ReactNode;
  rightRail: ReactNode;
  readerMode?: boolean;
  /** Which writing tab is lit: the overview is a publication, a part is an article. */
  active: "publications" | "articles";
}

export function PublicationShell({
  sidebar,
  document,
  rightRail,
  readerMode = false,
  active,
}: PublicationShellProps) {
  return (
    <div className="relative bg-paper print:bg-white">
      <WritingTabs active={active} />

      <section className="mx-auto w-full px-5 pt-8 pb-14 sm:max-w-[60rem] sm:px-8 lg:max-w-[92rem] lg:px-12 lg:pt-[2.6rem] lg:pb-16 print:max-w-none print:p-0">
        <div
          className={cn(
            "grid grid-cols-1 gap-10 lg:gap-14 print:!grid-cols-1",
            readerMode
              ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,3.2fr)] lg:[grid-template-columns:minmax(0,8.6fr)_minmax(0,3.2fr)]"
              : "lg:[grid-template-columns:minmax(0,2.4fr)_minmax(0,6.2fr)_minmax(0,3.2fr)]",
          )}
        >
          {!readerMode && <div className="print:hidden">{sidebar}</div>}

          <article className="publication-print-content min-w-0">{document}</article>

          <aside className="min-w-0 print:hidden">{rightRail}</aside>
        </div>
      </section>
    </div>
  );
}
