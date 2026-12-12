import { Node } from "@/components/ui/sheet-marks";
import { Pill } from "@/components/writing/marks";
import type { FieldNoteStage } from "@/lib/field-notes/types";
import { cn } from "@/lib/utils";
import { STAGE_ORDER, STAGES, StageGlyph } from "./stage";

const SEGMENT: Record<FieldNoteStage, string> = {
  seed: "border-dashed border-note bg-note-tint text-ink",
  growing: "border-note bg-[#efc98f] text-ink",
  grown: "border-pub bg-pub-tint text-ink",
};

/** Page heading for the notebook: eyebrow, title, lede, tally pills and the stage strip. */
export function NotesHeader({
  total,
  counts,
  years,
}: {
  total: number;
  counts: Record<FieldNoteStage, number>;
  years: string;
}) {
  const present = STAGE_ORDER.filter((s) => counts[s] > 0);
  const summary = present.map((s) => `${counts[s]} ${STAGES[s].label.toLowerCase()}`).join(", ");

  return (
    <>
      <div className="mb-6 flex items-center gap-3">
        <Node />
        <span className="label">R-20 · Notebook</span>
      </div>
      <h1 className="max-w-[62rem] font-serif text-[2.6rem] font-normal leading-[1.06] tracking-[-0.01em] sm:text-[3.6rem] lg:text-[5rem] lg:leading-[1.03]">
        Field notes
      </h1>
      <p className="mt-6 max-w-[46rem] font-serif text-[1.18rem] leading-[1.4] text-ink-2 lg:text-[1.5rem]">
        Short, unfinished observations from engineering, product and systems work. They are not
        publications. A note stays a seed until it has been tested against real work.
      </p>
      {total > 0 && (
        <div className="mt-6 flex flex-wrap gap-x-[0.9rem] gap-y-[0.6rem]">
          <Pill kind="field-notes">
            {total} {total === 1 ? "note" : "notes"}
          </Pill>
          {years && <Pill kind="field-notes">{years}</Pill>}
          {present.map((s) => (
            <Pill key={s} kind={s === "grown" ? "publications" : "field-notes"} className="gap-2">
              <StageGlyph stage={s} />
              {counts[s]} {STAGES[s].label.toLowerCase()}
            </Pill>
          ))}
        </div>
      )}
      {total > 0 && (
        <div className="mt-10 border-t border-ink pt-5">
          <div className="label mb-3 text-ink">
            Where the {total === 1 ? "note stands" : `${total} notes stand`}
          </div>
          <div role="img" aria-label={`${total} notes: ${summary}`} className="flex gap-px">
            {present.map((s) => (
              <div
                key={s}
                style={{ flexGrow: counts[s], flexBasis: 0 }}
                className={cn(
                  "min-w-0 overflow-hidden border px-3 py-3 font-mono text-[0.7rem] uppercase leading-none tracking-[0.1em] sm:text-xs",
                  SEGMENT[s],
                )}
              >
                {counts[s]} {STAGES[s].label}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
