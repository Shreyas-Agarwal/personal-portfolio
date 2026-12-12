/**
 * PublicationMetadata — the record card in the right rail.
 */

import { Tag } from "@/components/writing/marks";
import type { PublicationManifest } from "@/lib/publication/types";

interface PublicationMetadataProps {
  manifest: PublicationManifest;
  /** Canonical path of the page being read, for the "Cite as" line. */
  currentPath: string;
  /** Title of the part being read; omitted on the overview. */
  partTitle?: string;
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

/** "Shreyas Agarwal" → "Agarwal, S." */
function citeName(author: string): string {
  const parts = author.trim().split(/\s+/);
  if (parts.length < 2) return author;
  const last = parts[parts.length - 1];
  const initials = parts
    .slice(0, -1)
    .map((p) => `${p[0].toUpperCase()}.`)
    .join(" ");
  return `${last}, ${initials}`;
}

export function PublicationMetadata({
  manifest,
  currentPath,
  partTitle,
}: PublicationMetadataProps) {
  const year = new Date(manifest.date).getFullYear();
  const edition = [manifest.volume, manifest.revision].filter(Boolean).join(", ");
  const cite = [
    manifest.author ? `${citeName(manifest.author)} (${year}).` : `(${year}).`,
    partTitle
      ? `${partTitle}. ${manifest.title}${edition ? `, ${edition}` : ""}.`
      : `${manifest.title}${edition ? `, ${edition}` : ""}.`,
    `agarwal.systems${currentPath}`,
  ].join(" ");

  const rows: [string, React.ReactNode][] = [];
  if (manifest.author) rows.push(["Author", manifest.author]);
  rows.push(["Type", manifest.type.replace(/-/g, " ")]);
  if (manifest.program) rows.push(["Program", manifest.program]);
  if (edition)
    rows.push(["Volume", [manifest.volume, manifest.revision].filter(Boolean).join(" · ")]);
  rows.push(["Published", formatDate(manifest.date)]);
  if (manifest.readingTime) rows.push(["Reading", manifest.readingTime]);
  if (manifest.status) rows.push(["Status", manifest.status.replace(/-/g, " ")]);
  if (manifest.domains.length > 0) {
    rows.push([
      "Tags",
      <span key="tags" className="flex flex-wrap gap-[0.4rem]">
        {manifest.domains.map((d) => (
          <Tag key={d}>{d}</Tag>
        ))}
      </span>,
    ]);
  }

  return (
    <div>
      <div className="border border-ink bg-paper p-5">
        <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-[1.1rem] gap-y-2 text-[0.92rem]">
          {rows.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-3">
                {label}
              </dt>
              <dd className="m-0">{value}</dd>
            </div>
          ))}
          {manifest.github && (
            <>
              <dt className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-3">
                Source
              </dt>
              <dd className="m-0">
                <a
                  href={manifest.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-pub"
                >
                  Repository ↗
                </a>
              </dd>
            </>
          )}
        </dl>

        <div className="mt-5">
          <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink">
            Cite as
          </span>
          <div className="mt-[0.4rem] break-all border border-dashed border-[#8a857a] p-[0.7rem] font-mono text-[0.72rem] leading-[1.5] tracking-[0.02em] text-ink-2">
            {cite}
          </div>
        </div>
      </div>
    </div>
  );
}
