import Link from "next/link";
import { Label, Wrap } from "@/components/ui/sheet-marks";
import { NetworkNarrow, NetworkWide } from "./figures";

export function Networks() {
  return (
    <section id="n01" className="on-dark py-14 sm:py-16 lg:py-[5.5rem]">
      <Wrap>
        <div className="grid grid-cols-1 gap-[2.6rem] lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Label>Sheet N-01 · Networks</Label>
            <h2 className="mt-[0.8rem] mb-[1.2rem] font-serif text-[2.3rem] font-normal leading-[1.1] tracking-[-0.01em] sm:mt-[0.9rem] sm:text-[2.6rem] lg:mb-[1.4rem] lg:text-[3.2rem]">
              Where this comes from
            </h2>
            <p className="mb-4 font-serif text-[1.2rem] leading-[1.45] text-bone sm:mb-[1.2rem] sm:text-[1.25rem] lg:text-[1.45rem]">
              At ETH Zürich I simulated plant–insect networks under cascading extinction: which
              losses matter most, and where the tipping points sit, the thresholds past which a
              network cannot recover.
            </p>
            <p className="mb-4 font-serif text-[1.2rem] leading-[1.45] text-bone sm:mb-[1.2rem] sm:text-[1.25rem] lg:text-[1.45rem]">
              Every system on this page is built around the same question: what happens when a part
              goes missing?
            </p>
            <p className="mb-[1.6rem] font-serif text-[1.2rem] leading-[1.45] text-bone sm:mb-8 sm:text-[1.25rem] lg:text-[1.45rem]">
              Today I ask it of Switzerland’s public transport.{" "}
              <a
                href="https://transit.agarwal.systems"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-paper hover:text-signal"
              >
                Transit Intelligence
              </a>{" "}
              maps how far every station reaches, hour by hour, on H3 hexagons, and what the network
              cannot afford to lose.
            </p>
            <Link
              href="/works"
              className="hidden min-h-11 items-center gap-[0.6rem] border border-paper px-[1.4rem] text-[0.95rem] font-semibold hover:text-signal sm:inline-flex"
            >
              Open sheet N-01 →
            </Link>
          </div>
          <div>
            <NetworkNarrow className="block w-full sm:hidden" />
            <NetworkWide className="hidden w-full sm:block" />
            <Link
              href="/works"
              className="mt-[1.6rem] inline-flex min-h-12 w-full items-center justify-center border border-paper px-[1.2rem] text-[0.95rem] font-semibold hover:text-signal sm:hidden"
            >
              Open sheet N-01 →
            </Link>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
