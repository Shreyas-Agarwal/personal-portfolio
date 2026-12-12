import type { ComponentType } from "react";
import { Wrap } from "@/components/ui/sheet-marks";
import {
  StatMoveLessNarrow,
  StatMoveLessWide,
  StatRoundTripNarrow,
  StatRoundTripWide,
  StatSecondsNarrow,
  StatSecondsWide,
} from "./figures";

interface Stat {
  Wide: ComponentType<{ className?: string }>;
  Narrow: ComponentType<{ className?: string }>;
  headline: React.ReactNode;
  body: string;
  sheet: string;
  href: string;
}

const STATS: Stat[] = [
  {
    Wide: StatMoveLessWide,
    Narrow: StatMoveLessNarrow,
    headline: (
      <>
        <span className="hl">98%</span> less data
      </>
    ),
    body: "From 3 GB to about 60 MB, shaped on-prem before it reaches the BI layer.",
    sheet: "Sheet D-01 →",
    href: "#d01",
  },
  {
    Wide: StatSecondsWide,
    Narrow: StatSecondsNarrow,
    headline: (
      <>
        Hours to <span className="hl">seconds</span>
      </>
    ),
    body: "Dashboard load time, on data that is now about an hour old.",
    sheet: "Sheet D-01 →",
    href: "#d01",
  },
  {
    Wide: StatRoundTripWide,
    Narrow: StatRoundTripNarrow,
    headline: (
      <>
        30 s to <span className="hl">3–5 s</span>
      </>
    ),
    body: "Browser dashboards: the data arrives once, then queries run beside it.",
    sheet: "Sheet D-02 →",
    href: "#d02",
  },
];

export function Stats() {
  return (
    <section className="pb-12 sm:pb-16 lg:pb-[5.5rem]">
      <Wrap>
        <div className="grid grid-cols-1 border border-ink lg:grid-cols-3">
          {STATS.map((s) => (
            <div
              key={s.body}
              className="border-ink px-5 py-[1.4rem] sm:px-8 sm:py-[1.8rem] lg:p-8 [&:not(:first-child)]:border-t lg:[&:not(:first-child)]:border-t-0 lg:[&:not(:first-child)]:border-l"
            >
              <s.Narrow className="block w-full sm:hidden" />
              <s.Wide className="hidden w-full max-w-[21rem] sm:block lg:max-w-none" />
              <div className="mt-4 font-serif text-[2rem] leading-[1.15] sm:mt-[1.3rem] sm:text-[2.6rem] sm:leading-[1.1]">
                {s.headline}
              </div>
              <p className="mt-2 mb-[0.8rem] text-[0.95rem] text-ink-2 sm:mt-[0.6rem] sm:mb-4">
                {s.body}
              </p>
              <a href={s.href} className="label !text-ink hover:text-alert">
                {s.sheet}
              </a>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
