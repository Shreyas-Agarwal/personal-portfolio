import { Label, Wrap } from "@/components/ui/sheet-marks";
import { HeroMedium, HeroNarrow, HeroWide } from "./figures";

const FACTS = [
  { label: "Kolkata, India", dot: "#161616" },
  { label: "Master’s research, ETH Zürich", dot: "#4a7a34" },
  { label: "Competitive dancer", dot: "#d4672a" },
  { label: "Reads fantasy for the worldbuilding", dot: "#6a3577" },
];

export function Hero() {
  return (
    <section className="pt-10 pb-8 sm:pt-14 sm:pb-10 lg:pt-20 lg:pb-12">
      <Wrap>
        <div className="mb-8 flex items-center gap-[0.8rem]">
          <i aria-hidden="true" className="node-mark border-[#d4672a] bg-[#d4672a]" />
          <Label>A-00 · About</Label>
        </div>
        <h1 className="m-0 max-w-[66rem] font-serif text-[2.5rem] font-normal leading-[1.06] tracking-[-0.02em] sm:text-[3.5rem] sm:leading-[1.05] lg:text-[5rem] lg:leading-[1.03]">
          The best-coordinated system I know has two people,{" "}
          <em className="text-[#d4672a]">no plan</em> and no words.
        </h1>
        <p className="mt-8 mb-[2.4rem] max-w-[40rem] font-serif text-[1.15rem] leading-[1.4] text-ink-2 sm:text-[1.3rem] lg:max-w-[46rem] lg:text-[1.6rem]">
          I’m Shreyas, a data and systems engineer in Kolkata. Before software, I studied how
          ecological networks collapse. Outside it, I dance. This page is about the parts of my life
          that taught me how to build.
        </p>
        <ul className="m-0 flex list-none flex-wrap gap-[0.7rem] p-0">
          {FACTS.map((f) => (
            <li
              key={f.label}
              className="flex items-center gap-[0.6rem] border border-ink px-4 py-[0.55rem] text-[0.95rem] font-medium"
            >
              <i
                aria-hidden="true"
                className="node-mark"
                style={{ borderColor: f.dot, background: f.dot }}
              />
              {f.label}
            </li>
          ))}
        </ul>

        <div className="mt-[2.4rem] sm:mt-12 lg:mt-16">
          <HeroNarrow className="block w-full sm:hidden" />
          <HeroMedium className="hidden w-full sm:block lg:hidden" />
          <HeroWide className="hidden w-full lg:block" />
        </div>
      </Wrap>
    </section>
  );
}
