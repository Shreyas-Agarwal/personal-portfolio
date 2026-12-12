import { Band, Label, RegMark, SectionRule, Stroke, Wrap } from "@/components/ui/sheet-marks";

const TILES = [
  {
    id: "d02",
    sheet: "Sheet D-02 · Data engineering",
    title: "Move the query to the data",
    body: "A browser-native analytics engine. The dataset downloads once, then every filter, sort and brush runs in the tab. Its design record lists what it deliberately does not own: sync, collaboration, multi-tab coordination.",
  },
  {
    id: "p01",
    sheet: "Sheet P-01 · Product & platform",
    title: "Quantities that can be replayed",
    body: "Quant generates quantities from the model, versioned so any past result can be reproduced exactly. Track adds schedule and progress on the same backend. Both are running with pilot clients.",
  },
];

export function Tiles() {
  return (
    <Band>
      <Wrap>
        <SectionRule />
        <div className="grid grid-cols-1 gap-[1.8rem] sm:grid-cols-2 sm:gap-[1.6rem] lg:gap-12">
          {TILES.map((t) => (
            <article
              key={t.id}
              id={t.id}
              className="relative border border-ink p-[1.4rem] sm:p-6 lg:p-[2.2rem]"
            >
              <RegMark className="absolute -top-[7px] -right-[7px]" />
              <Stroke className="mb-[1.2rem] w-[40%] sm:mb-[1.4rem]" />
              <Label>{t.sheet}</Label>
              <h3 className="mt-[0.6rem] mb-[0.8rem] font-serif text-[1.5rem] font-normal leading-[1.12] tracking-[-0.01em] sm:mt-[0.7rem] sm:mb-4 sm:text-[1.6rem] lg:text-[2rem]">
                {t.title}
              </h3>
              <p className="m-0 text-ink-2 lg:text-[1.05rem]">{t.body}</p>
            </article>
          ))}
        </div>
      </Wrap>
    </Band>
  );
}
