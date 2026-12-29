import { Label, Node, Wrap } from "@/components/ui/sheet-marks";
import { TimelineMedium, TimelineWide } from "./figures";

function Legend({ children, variant }: { children: string; variant?: "signal" | "not-built" }) {
  return (
    <span className="flex items-center gap-[0.6rem] pt-[0.3rem]">
      <Node variant={variant} />
      <Label>{children}</Label>
    </span>
  );
}

export function Hero() {
  return (
    <section className="pt-10 pb-8 sm:pt-14 sm:pb-10 lg:pt-20 lg:pb-12">
      <Wrap>
        <div className="mb-[1.8rem] flex items-center gap-[0.8rem]">
          <Node />
          <Label>W-00 · Register</Label>
        </div>
        <h1 className="m-0 max-w-[40rem] font-serif text-[2.6rem] font-normal leading-[1.06] tracking-[-0.01em] sm:text-[3.5rem] sm:leading-[1.05] lg:max-w-[60rem] lg:text-[5rem] lg:leading-[1.03]">
          What I’ve built, filed by the <em>problem</em> it solved.
        </h1>
        <p className="mt-[1.8rem] mb-0 max-w-[38rem] font-serif text-[1.2rem] leading-[1.4] text-ink-2 sm:text-[1.35rem] lg:max-w-[46rem] lg:text-[1.6rem]">
          Pipelines, engines and agents in production, one published customer story, and the
          research underneath. Most of it built with a small team of five that I lead.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-[1.8rem] gap-y-[0.7rem]">
          <Legend variant="signal">In production</Legend>
          <Legend>Pilot, beta, delivered or complete</Legend>
          <Legend variant="not-built">Demo</Legend>
        </div>
        <div className="mt-12 hidden sm:block">
          <TimelineMedium className="block w-full lg:hidden" />
          <TimelineWide className="hidden w-full lg:block" />
        </div>
      </Wrap>
    </section>
  );
}
