"use client";

import { ExternalLink } from "lucide-react";
import type React from "react";

interface PdfViewerProps {
  url: string;
  title: string;
  projectId?: string;
}

const AU_CLASS_URL =
  "https://www.autodesk.com/autodesk-university/class/DLFs-Journey-Toward-Smarter-Faster-Sharper-Construction-Delivery-Across-a-50-Million-Square-Foot-Portfolio-2025";

export function PdfViewer({ url, title, projectId }: PdfViewerProps) {
  // Right-click is disabled on the frame so the browser's "Save as" is not offered.
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  // Hide the toolbar and side panes inside the embedded viewer.
  const secureUrl = `${url}#toolbar=0&navpanes=0&statusbar=0&messages=0`;

  const documentName = url.split("/").pop() || "document.pdf";
  const isAU = projectId === "dlf-acc-implementation";
  const badgeLabel = isAU ? "AU2025 class contribution" : "Technical system presentation";

  const link =
    "group inline-flex shrink-0 items-center gap-2 border border-ink px-4 py-2 text-[0.9rem] font-medium transition-colors hover:bg-ink hover:text-paper";

  return (
    <div onContextMenu={handleContextMenu} className="border border-ink bg-paper">
      <div className="flex flex-col gap-4 border-b border-ink bg-paper-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="label text-pub">{badgeLabel}</span>
          <h3 className="m-0 mt-1 font-mono text-[0.8rem] tracking-[0.02em] break-all text-ink-2">
            {documentName}
          </h3>
        </div>
        <a
          href={isAU ? AU_CLASS_URL : url}
          target="_blank"
          rel="noopener noreferrer"
          className={link}
        >
          {isAU ? "AU 2025 class page" : "Open in new tab"}
          <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </div>

      <div className="relative h-[70vh] min-h-[28rem] w-full bg-paper-2 sm:h-[650px]">
        {/* Transparent shield over the top edge to block the browser's hover toolbar. */}
        <div className="pointer-events-auto absolute top-0 right-0 left-0 z-10 h-16 bg-transparent" />
        <iframe src={secureUrl} className="h-full w-full border-none bg-paper" title={title} />
      </div>
    </div>
  );
}
