import Link from "next/link";
import { cn } from "@/lib/utils";
import { getWritingCounts, WRITING_KINDS, type WritingKind } from "@/lib/writing";

const COLORS: Record<WritingKind, string> = {
  publications: "var(--color-pub)",
  articles: "var(--color-art)",
  "field-notes": "var(--color-note)",
};

/**
 * The tab bar under the header on every Writing page: All writing, Publications,
 * Articles, Field notes, each with its live count.
 */
export function WritingTabs({ active }: { active: "all" | WritingKind }) {
  const counts = getWritingCounts();
  const countFor: Record<WritingKind, number> = {
    publications: counts.publications,
    articles: counts.articles,
    "field-notes": counts.notes,
  };

  const tab =
    "flex items-center gap-[0.6rem] whitespace-nowrap border-r border-ink px-[1.4rem] py-[0.8rem] text-[0.95rem] font-medium hover:bg-paper-2";

  return (
    <nav
      aria-label="Writing"
      className="flex overflow-x-auto border-b border-ink bg-paper print:hidden"
    >
      <Link
        href="/writing"
        aria-current={active === "all" ? "page" : undefined}
        className={cn(
          tab,
          active === "all" && "bg-paper-2 shadow-[inset_0_-3px_0_var(--color-ink)]",
        )}
      >
        All writing
      </Link>
      {(Object.keys(WRITING_KINDS) as WritingKind[]).map((kind) => (
        <Link
          key={kind}
          href={WRITING_KINDS[kind].href}
          aria-current={active === kind ? "page" : undefined}
          className={cn(tab, active === kind && "bg-paper-2")}
          style={active === kind ? { boxShadow: `inset 0 -3px 0 ${COLORS[kind]}` } : undefined}
        >
          <i
            aria-hidden="true"
            className="inline-block size-[0.6rem] rounded-full"
            style={{ background: COLORS[kind] }}
          />
          {WRITING_KINDS[kind].label}
          <b className="font-mono text-[0.72rem] font-normal text-ink-3">{countFor[kind]}</b>
        </Link>
      ))}
    </nav>
  );
}
