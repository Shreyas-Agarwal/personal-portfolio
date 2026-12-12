import { Wrap } from "@/components/ui/sheet-marks";

const STOPS = [
  { name: "Movement", color: "#d4672a" },
  { name: "Ecology", color: "#4a7a34" },
  { name: "Cities", color: "#1c5aa6" },
  { name: "Fiction", color: "#6a3577" },
];

export function Thread() {
  return (
    <section className="on-dark py-16 lg:py-24">
      <Wrap>
        <span className="label">The thread</span>
        <h2 className="mt-4 mb-[1.6rem] max-w-[62rem] font-serif text-[2.1rem] font-normal leading-[1.15] tracking-[-0.015em] sm:text-[2.6rem] sm:leading-[1.12] lg:text-[3.6rem] lg:leading-[1.1]">
          The subject kept changing. The question never did.
        </h2>
        <p className="mb-8 max-w-[50rem] font-serif text-[1.15rem] leading-[1.45] text-bone sm:mb-12 sm:text-[1.25rem] lg:text-[1.5rem]">
          Biology, networks, cities, software, teams. Each time I was asking the same thing: how do
          independent parts stay coordinated, and what happens when one of them goes missing?
        </p>

        {/* Phone: a vertical thread */}
        <ol className="m-0 ml-[0.55rem] flex list-none flex-col border-l-2 border-ink-3 p-0 sm:hidden">
          {[...STOPS, { name: "The work", color: "" }].map((s) => (
            <li key={s.name} className="-ml-[0.65rem] flex items-center gap-4 py-[0.6rem]">
              {s.color ? (
                <span
                  aria-hidden="true"
                  className="size-[1.2rem] flex-none rounded-full"
                  style={{ background: s.color }}
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="size-5 flex-none rotate-45 border-2 border-signal bg-ink"
                />
              )}
              <span className="label !text-bone data-[work=true]:!text-signal" data-work={!s.color}>
                {s.name}
              </span>
            </li>
          ))}
        </ol>

        {/* Tablet and up: a horizontal thread */}
        <div className="hidden max-w-[72rem] sm:block">
          <div aria-hidden="true" className="flex items-center">
            {STOPS.map((s) => (
              <div key={s.name} className="contents">
                <span
                  className="size-[1.2rem] flex-none rounded-full"
                  style={{ background: s.color }}
                />
                <div className="h-0.5 flex-1 bg-ink-3" />
              </div>
            ))}
            <span className="size-[1.4rem] flex-none rotate-45 border-2 border-signal" />
          </div>
          <div className="label mt-[0.8rem] flex justify-between">
            {STOPS.map((s) => (
              <span key={s.name}>{s.name}</span>
            ))}
            <span className="!text-signal">The work</span>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
