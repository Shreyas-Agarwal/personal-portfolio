import Link from "next/link";
import { Node, Wrap } from "@/components/ui/sheet-marks";
import { FlowMedium, FlowNarrow, FlowWide } from "./figures";

const btn =
  "inline-flex min-h-12 items-center justify-center gap-[0.6rem] px-[1.2rem] text-[0.95rem] font-semibold sm:min-h-11 sm:px-[1.4rem]";

export function Hero() {
  return (
    <section className="pt-10 pb-10 sm:pt-14 sm:pb-14 lg:pt-20 lg:pb-[4.5rem]">
      <Wrap>
        <div className="mb-[1.4rem] flex items-center gap-[0.7rem] sm:mb-8 sm:gap-[0.8rem]">
          <Node />
          <span className="label">H-00 · Index</span>
        </div>

        <h1 className="m-0 max-w-[62rem] font-serif text-[2.7rem] font-normal leading-[1.05] tracking-[-0.02em] sm:text-[3.7rem] sm:leading-[1.04] lg:text-[5.4rem] lg:leading-[1.02]">
          I build data systems that <em>keep working</em> when things break.
        </h1>
        <p className="mt-[1.4rem] mb-[1.8rem] max-w-[38rem] font-serif text-[1.2rem] leading-[1.4] text-ink-2 sm:my-8 sm:mb-[2.4rem] sm:text-[1.35rem] lg:max-w-[44rem] lg:text-[1.6rem]">
          Data engineering and platform architecture, with the product thinking around them. Before
          software, I studied how ecological networks collapse. It turned out to be the same
          question.
        </p>

        <div className="flex flex-col gap-[0.8rem] sm:flex-row sm:items-center sm:gap-[1.2rem]">
          <a href="#work" className={`${btn} bg-ink text-paper hover:text-signal`}>
            See the work ↓
          </a>
          <Link href="/writing" className={`${btn} border border-ink hover:text-alert`}>
            Read the writing
          </Link>
        </div>

        <div className="mt-[2.4rem] sm:mt-12 lg:mt-16">
          <FlowNarrow className="block w-full sm:hidden" />
          <FlowMedium className="hidden w-full sm:block lg:hidden" />
          <FlowWide className="hidden w-full lg:block" />
        </div>
      </Wrap>
    </section>
  );
}
