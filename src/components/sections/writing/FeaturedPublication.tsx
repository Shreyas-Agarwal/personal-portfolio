import Link from "next/link";
import { Pill } from "@/components/writing/marks";
import type { PublicationArticle, PublicationManifest } from "@/lib/publication/types";
import { formatDate, plural, programOf, typeLabel } from "./lib";
import { TypeIcon } from "./TypeIcon";

const MAX_PARTS = 8;

/** The most recent publication, set as a card with its parts listed alongside. */
export function FeaturedPublication({
  publication,
  parts,
}: {
  publication: PublicationManifest;
  parts: PublicationArticle[];
}) {
  const href = `/works/publications/${publication.id}`;
  const shown = parts.slice(0, MAX_PARTS);
  const published = [formatDate(publication.date), publication.volume, publication.revision]
    .filter(Boolean)
    .join(" · ");

  return (
    <div
      className={`grid items-start gap-[1.8rem] border border-pub bg-pub-tint p-[1.3rem] sm:p-[1.6rem] lg:p-8 ${
        shown.length > 0 ? "lg:grid-cols-2 lg:gap-12" : ""
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center gap-[0.6rem]">
          <Pill>Currently reading</Pill>
          <Pill kind="publications">
            <TypeIcon type={publication.type} size={16} />
            {typeLabel(publication.type)}
          </Pill>
        </div>
        <h2 className="mt-[1.2rem] mb-[0.9rem] font-serif text-[2rem] font-normal leading-[1.12] tracking-[-0.01em] sm:text-[2.2rem] lg:text-[2.6rem]">
          {publication.title}
        </h2>
        {publication.abstract && (
          <p className="mb-[1.2rem] font-serif text-[1.15rem] leading-[1.45] text-[#2c2a26] lg:text-[1.25rem]">
            {publication.abstract}
          </p>
        )}
        <dl className="mb-[1.6rem] grid grid-cols-[auto_1fr] gap-x-[1.1rem] gap-y-2 text-[0.92rem]">
          <dt className="label">Program</dt>
          <dd className="m-0">{programOf(publication)}</dd>
          <dt className="label">Published</dt>
          <dd className="m-0">{published}</dd>
          {parts.length > 0 && (
            <>
              <dt className="label">Parts</dt>
              <dd className="m-0">{plural(parts.length, "article")}</dd>
            </>
          )}
        </dl>
        <div className="flex flex-wrap gap-[0.8rem]">
          <Link
            href={href}
            className="inline-flex min-h-11 items-center bg-pub px-[1.4rem] text-[0.95rem] font-semibold text-paper hover:opacity-90"
          >
            Read the {parts.length > 1 ? "series" : "publication"} →
          </Link>
          {parts[0] && (
            <Link
              href={parts[0].url}
              className="inline-flex min-h-11 items-center border border-pub px-[1.4rem] text-[0.95rem] font-semibold text-pub hover:bg-paper"
            >
              Start at part 1
            </Link>
          )}
        </div>
      </div>

      {shown.length > 0 && (
        <ul className="m-0 list-none border-t border-ink p-0">
          {shown.map((part, i) => (
            <li key={part.id} className="border-b border-ink">
              <Link
                href={part.url}
                className="flex items-center gap-4 px-[0.4rem] py-[0.8rem] hover:bg-paper-2"
              >
                <Pill kind="articles" className="min-w-[2.6rem] justify-center">
                  {String(i + 1).padStart(2, "0")}
                </Pill>
                <span className="font-serif text-[1.15rem] leading-[1.3] lg:text-[1.25rem]">
                  {part.title}
                </span>
              </Link>
            </li>
          ))}
          {parts.length > shown.length && (
            <li className="border-b border-ink">
              <Link href={href} className="label block px-[0.4rem] py-[0.8rem] hover:bg-paper-2">
                + {parts.length - shown.length} more parts →
              </Link>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
