import type { ReactNode } from "react";
import { Band, Gate, Label, Node, RegMark, SectionRule, Wrap } from "@/components/ui/sheet-marks";
import { cn } from "@/lib/utils";

type Marker = "node" | "gate" | "signal" | "not-built";

export interface CaseRow {
  label: string;
  marker: Marker;
  body: ReactNode;
  muted?: boolean;
}

function RowMarker({ marker }: { marker: Marker }) {
  if (marker === "gate") return <Gate />;
  if (marker === "signal") return <Node variant="signal" />;
  if (marker === "not-built") return <Node variant="not-built" />;
  return <Node />;
}

interface CaseSheetProps {
  id: string;
  sheet: string;
  title: string;
  /** Key facts in the card: Client, Setting, Role, Status … */
  facts: Array<{ label: string; value: ReactNode }>;
  rows: CaseRow[];
  /** Figure drawn per layout, plus its caption */
  figure: { wide: ReactNode; narrow: ReactNode; caption: string };
  first?: boolean;
}

/**
 * One sheet of the register: a card of facts beside the Situation / Constraint /
 * Decision / Result / Not built narrative, with a figure underneath.
 */
export function CaseSheet({ id, sheet, title, facts, rows, figure, first }: CaseSheetProps) {
  return (
    <Band id={id} className={first ? "pt-4 sm:pt-4 lg:pt-4" : "pt-8 sm:pt-8 lg:pt-8"}>
      <Wrap>
        <SectionRule />
        <div className="grid grid-cols-1 gap-[2.2rem] sm:gap-[2.6rem] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div className="relative self-start border border-ink bg-paper p-[1.4rem] sm:p-[1.8rem] lg:p-[2.2rem]">
            <RegMark className="absolute -top-[7px] -left-[7px]" />
            <Label>{sheet}</Label>
            <h2 className="mt-[0.8rem] mb-[1.4rem] font-serif text-[1.8rem] font-normal leading-[1.1] tracking-[-0.01em] lg:text-[2.2rem]">
              {title}
            </h2>
            <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-[1.1rem] gap-y-[0.55rem] text-[0.95rem]">
              {facts.map((f) => (
                <div key={f.label} className="contents">
                  <Label as="dt">{f.label}</Label>
                  <dd className="m-0">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <div className="grid grid-cols-1 gap-[0.4rem] sm:grid-cols-[8.5rem_1fr] sm:gap-x-[1.4rem] sm:gap-y-[1.3rem] lg:grid-cols-[9.5rem_1fr] lg:gap-x-[1.8rem] lg:gap-y-6">
              {rows.map((r) => (
                <div
                  key={r.label}
                  className="mt-[1.1rem] first:mt-0 sm:m-0 sm:contents sm:first:m-0"
                >
                  <span className="mb-[0.4rem] flex items-center gap-[0.6rem] sm:mb-0 sm:pt-[0.3rem]">
                    <RowMarker marker={r.marker} />
                    <Label>{r.label}</Label>
                  </span>
                  <p
                    className={cn(
                      "m-0 font-serif text-[1.2rem] leading-[1.4] sm:text-[1.3rem] lg:text-[1.45rem]",
                      r.muted && "text-ink-2",
                    )}
                  >
                    {r.body}
                  </p>
                </div>
              ))}
            </div>

            <figure className="m-0 mt-12 border-t border-ink pt-8">
              <div className="sm:hidden">{figure.narrow}</div>
              <div className="hidden sm:block">{figure.wide}</div>
              <Label as="figcaption" className="mt-[0.8rem] block">
                {figure.caption}
              </Label>
            </figure>
          </div>
        </div>
      </Wrap>
    </Band>
  );
}
