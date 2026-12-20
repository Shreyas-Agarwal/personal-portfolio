import { Label, Wrap } from "@/components/ui/sheet-marks";
import { NetworkNarrow, NetworkWide } from "./figures";

const LABS = [
  {
    tag: "L-01 · Transit Intelligence",
    title: "Reach, weak points and knock-on delays",
    body: "Switzerland’s scheduled public transport treated as a system: how far each station reaches, what the network cannot lose, and how a delay spreads.",
    href: "#l01",
  },
  {
    tag: "L-01 · Go Event Lab",
    title: "Event processing under load",
    body: "Benchmarks for concurrency and event processing, to see where designs actually break.",
  },
  {
    tag: "L-01 · Lakehouse Lab",
    title: "From Pandas to Spark",
    body: "The same analytical system rebuilt at each scale, to learn when each tool starts to pay for itself.",
  },
];

export function OriginAndLabs() {
  return (
    <section id="n01" className="on-dark py-14 sm:py-16 lg:py-[5.5rem]">
      <Wrap>
        <div className="grid grid-cols-1 gap-8 sm:gap-[2.6rem] lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Label>Sheet N-01 · Networks</Label>
            <h2 className="mt-[0.9rem] mb-[1.4rem] font-serif text-[2.2rem] font-normal leading-[1.1] tracking-[-0.01em] sm:text-[2.4rem] lg:text-[3.2rem]">
              Where this comes from
            </h2>
            <p className="mb-[1.2rem] font-serif text-[1.2rem] leading-[1.45] text-bone sm:text-[1.3rem] lg:text-[1.45rem]">
              At ETH Zürich I simulated plant–insect networks under cascading extinction: which
              losses matter most, and where the tipping points sit, the thresholds past which a
              network cannot recover.
            </p>
            <p className="m-0 font-serif text-[1.2rem] leading-[1.45] text-bone sm:text-[1.3rem] lg:text-[1.45rem]">
              Every system on this page is built around the same question: what happens when a part
              goes missing?
            </p>
          </div>
          <div>
            <NetworkNarrow className="block w-full sm:hidden" />
            <NetworkWide className="hidden w-full sm:block" />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-[1.4rem] sm:gap-[1.6rem] lg:mt-[4.5rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {LABS.map((l) => (
            <div key={l.tag} className="border-t border-paper pt-[1.1rem]">
              <Label>{l.tag}</Label>
              <h3 className="mt-[0.4rem] mb-2 font-serif text-[1.5rem] font-normal leading-[1.2]">
                {l.title}
              </h3>
              <p className="m-0 text-[0.98rem] text-dark-body">{l.body}</p>
              {l.href && (
                <a href={l.href} className="label mt-[0.8rem] inline-block underline">
                  Read sheet L-01 ↓
                </a>
              )}
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
