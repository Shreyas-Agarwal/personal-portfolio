import { Label, Node, Wrap } from "@/components/ui/sheet-marks";
import { Pill } from "@/components/writing/marks";
import type { WritingKind } from "@/lib/writing";

/** Page head shared by the Publications and Articles indexes. */
export function IndexHero({
  kind,
  code,
  title,
  lede,
  facts,
}: {
  kind: WritingKind;
  code: string;
  title: string;
  lede: string;
  facts: string[];
}) {
  return (
    <section className="pt-[2.2rem] pb-[1.6rem] sm:pt-12 sm:pb-8 lg:pt-[4.5rem] lg:pb-10">
      <Wrap>
        <div className="mb-[1.6rem] flex items-center gap-[0.8rem]">
          <Node />
          <Label>{code}</Label>
        </div>
        <h1 className="m-0 max-w-[62rem] font-serif text-[2.6rem] font-normal leading-[1.06] tracking-[-0.01em] sm:text-[3.5rem] sm:leading-[1.05] lg:text-[5rem] lg:leading-[1.03]">
          {title}
        </h1>
        <p className="mt-[1.6rem] mb-0 max-w-[46rem] font-serif text-[1.18rem] leading-[1.4] text-ink-2 sm:text-[1.3rem] lg:text-[1.5rem]">
          {lede}
        </p>
        <div className="mt-[1.6rem] flex flex-wrap gap-x-[0.9rem] gap-y-[0.6rem]">
          {facts.map((f) => (
            <Pill key={f} kind={kind}>
              {f}
            </Pill>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
