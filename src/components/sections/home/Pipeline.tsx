import Link from "next/link";
import { Band, Gate, Label, Node, RegMark, SectionRule, Wrap } from "@/components/ui/sheet-marks";
import { LedgerNarrow, LedgerWide } from "./figures";

const FACTS: Array<{
  label: string;
  marker: React.ReactNode;
  body: React.ReactNode;
  muted?: boolean;
}> = [
  {
    label: "Situation",
    marker: <Node />,
    body: "Dashboards took hours to load, on a 3 GB extract.",
  },
  {
    label: "Constraint",
    marker: <Node />,
    body: "Administrator access once, on a Windows machine on site, yet the pipeline had to keep upgrading itself.",
  },
  {
    label: "Decision",
    marker: <Gate />,
    body: "An always-on host supervises the engine. Engines install side by side and roll back. Stages hand off through a ledger, so a crash never means a re-download.",
  },
  {
    label: "Result",
    marker: <Node variant="signal" />,
    body: (
      <>
        <span className="hl">98% less data</span>, loads in seconds, data about an hour old.
      </>
    ),
  },
  {
    label: "Not built",
    marker: <Node variant="not-built" />,
    body: "Incremental processing. Designed, then deferred until the need is real.",
    muted: true,
  },
];

export function Pipeline() {
  return (
    <Band id="d01">
      <Wrap>
        <SectionRule />
        <div className="grid grid-cols-1 gap-[2.6rem] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div className="relative self-start border border-ink p-[1.4rem] sm:p-[1.8rem]">
            <RegMark className="absolute -top-[7px] -left-[7px]" />
            <Label>Sheet D-01 · Data engineering</Label>
            <h2 className="mt-[0.7rem] mb-[1.2rem] font-serif text-[1.7rem] font-normal leading-[1.12] tracking-[-0.01em] sm:mt-[0.8rem] sm:mb-[1.4rem] sm:text-[1.9rem] lg:text-[2.2rem]">
              The pipeline that runs where the data lives
            </h2>
            <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[0.95rem] sm:gap-x-[1.2rem] sm:gap-y-[0.6rem]">
              <Label as="dt">Client</Label>
              <dd className="m-0">A large construction developer</dd>
              <Label as="dt">Setting</Label>
              <dd className="m-0">On-prem, Windows</dd>
              <Label as="dt">Status</Label>
              <dd className="m-0">
                <span className="chip bg-signal">In production</span>
              </dd>
            </dl>
          </div>

          <div>
            <div className="mt-0 flex flex-col gap-[1.4rem] sm:grid sm:grid-cols-[8.5rem_1fr] sm:gap-x-[1.4rem] sm:gap-y-[1.3rem] lg:grid-cols-[9.5rem_1fr] lg:gap-x-[1.8rem] lg:gap-y-6">
              {FACTS.map((f) => (
                <div key={f.label} className="sm:contents">
                  <span className="mb-[0.4rem] flex items-center gap-[0.6rem] sm:mb-0 sm:pt-[0.3rem]">
                    {f.marker}
                    <Label>{f.label}</Label>
                  </span>
                  <p
                    className={`m-0 font-serif text-[1.2rem] leading-[1.4] sm:text-[1.3rem] lg:text-[1.45rem] ${f.muted ? "text-ink-2" : ""}`}
                  >
                    {f.body}
                  </p>
                </div>
              ))}
            </div>

            <figure className="m-0 mt-[2.4rem] border-t border-ink pt-[1.6rem] sm:mt-12 sm:pt-8">
              <LedgerNarrow className="block w-full sm:hidden" />
              <LedgerWide className="hidden w-full sm:block" />
              <Label as="figcaption" className="mt-[0.6rem] block">
                Fig. 1 · A failure as a designed state
              </Label>
            </figure>

            <Link
              href="/works/publications/architecture-of-information-systems"
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center border border-ink px-[1.2rem] text-[0.95rem] font-semibold hover:text-alert sm:mt-[2.4rem] sm:min-h-11 sm:w-auto sm:px-[1.4rem]"
            >
              <span className="sm:hidden">The architecture series →</span>
              <span className="hidden sm:inline">How it is built: the architecture series →</span>
            </Link>
          </div>
        </div>
      </Wrap>
    </Band>
  );
}
