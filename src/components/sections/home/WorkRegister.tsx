import Link from "next/link";
import { Band, SectionRule, Wrap } from "@/components/ui/sheet-marks";
import { cn } from "@/lib/utils";
import { WorkMapNarrow, WorkMapWide } from "./figures";

interface Entry {
  code: string;
  category: string;
  title: string;
  chip: string;
  live?: boolean;
  /** In-page anchors stay plain; routes use next/link. Absent = not a link. */
  href?: string;
  placeholder?: boolean;
}

const ENTRIES: Entry[] = [
  {
    code: "N-01",
    category: "Networks",
    title: "Extinction dynamics in plant–insect networks, ETH Zürich",
    chip: "Complete",
    href: "#n01",
  },
  {
    code: "D-01",
    category: "Data engineering",
    title: "On-prem pipeline for a large construction developer",
    chip: "Live",
    live: true,
    href: "#d01",
  },
  {
    code: "D-02",
    category: "Data engineering",
    title: "Browser-native analytics engine",
    chip: "Live",
    live: true,
    href: "#d02",
  },
  {
    code: "P-01",
    category: "Product & platform",
    title: "Quant and Track: quantities and schedules from the model",
    chip: "Pilot",
    href: "#p01",
  },
  {
    code: "C-01",
    category: "Consulting",
    title: "[Consulting: the problem, not the client]",
    chip: "[ ]",
    placeholder: true,
  },
  {
    code: "L-01",
    category: "Labs",
    title: "Transit Intelligence, Go Event Lab, Lakehouse Lab",
    chip: "R&D",
    href: "/works#l01",
  },
  {
    code: "W-01",
    category: "Writing",
    title: "Architecture of Information Systems",
    chip: "Series",
    href: "/writing",
  },
];

function Chip({ entry }: { entry: Entry }) {
  return <span className={cn("chip", entry.live && "bg-signal")}>{entry.chip}</span>;
}

function EntryLink({
  entry,
  className,
  children,
}: {
  entry: Entry;
  className?: string;
  children: React.ReactNode;
}) {
  if (!entry.href) return <div className={className}>{children}</div>;
  if (entry.href.startsWith("/"))
    return (
      <Link href={entry.href} className={className}>
        {children}
      </Link>
    );
  return (
    <a href={entry.href} className={className}>
      {children}
    </a>
  );
}

export function WorkRegister() {
  return (
    <Band id="work">
      <Wrap>
        <SectionRule />
        <div className="grid grid-cols-1 gap-[2.6rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-[4.5rem]">
          <div>
            <h2 className="m-0 font-serif text-[2rem] font-normal leading-[1.12] tracking-[-0.01em] sm:text-[2.2rem] sm:leading-[1.1] lg:text-[2.6rem]">
              Sheet register, as a system
            </h2>
            <p className="mt-[0.9rem] mb-[1.6rem] max-w-[34rem] text-ink-2 sm:mt-4 sm:mb-8">
              <span className="sm:hidden">
                Seven bodies of work and the three ideas they share. Tap a node to jump to it.
              </span>
              <span className="hidden sm:inline">
                Seven bodies of work and the three ideas they share. The diamonds are the ideas;
                follow a line to see where each one was tested.
              </span>
            </p>
            <WorkMapNarrow className="block w-full sm:hidden" />
            <WorkMapWide className="hidden w-full sm:block" />
          </div>

          {/* Phone: stacked rows with the category beside the code */}
          <ul className="m-0 mt-8 list-none border-t-2 border-ink p-0 sm:hidden">
            {ENTRIES.map((e, i) => (
              <li key={e.code} className={cn(i < ENTRIES.length - 1 && "border-b border-ink")}>
                <EntryLink entry={e} className="block py-[1.1rem]">
                  <span className="label mb-[0.4rem] flex items-center gap-[0.6rem]">
                    {e.code} · {e.category}
                  </span>
                  <span
                    className={cn(
                      "mb-2 block font-serif text-[1.2rem] leading-[1.3]",
                      e.placeholder && "text-ink-4",
                    )}
                  >
                    {e.title}
                  </span>
                  <Chip entry={e} />
                </EntryLink>
              </li>
            ))}
          </ul>

          {/* Tablet and up: ruled index */}
          <ul className="m-0 hidden list-none border-t-2 border-ink p-0 pt-[0.4rem] sm:block">
            {ENTRIES.map((e, i) => (
              <li key={e.code}>
                <EntryLink
                  entry={e}
                  className={cn(
                    "grid grid-cols-[4rem_1fr_auto] items-baseline gap-4 py-[0.95rem] hover:bg-paper-2 hover:text-ink",
                    i < ENTRIES.length - 1 && "border-b border-ink",
                  )}
                >
                  <span className="label !text-ink">{e.code}</span>
                  <span className={cn("font-serif text-[1.2rem]", e.placeholder && "text-ink-4")}>
                    {e.title}
                  </span>
                  <Chip entry={e} />
                </EntryLink>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </Band>
  );
}
