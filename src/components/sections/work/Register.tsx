import { Band, Chip, Label, SectionRule, Wrap } from "@/components/ui/sheet-marks";

const ENTRIES: Array<{
  code: string;
  href: string;
  title: string;
  chip: string;
  tone?: "live" | "demo";
}> = [
  {
    code: "D-01",
    href: "#d01",
    title: "On-prem pipeline for a large construction developer",
    chip: "Live",
    tone: "live",
  },
  {
    code: "D-02",
    href: "#d02",
    title: "Browser-native analytics engine",
    chip: "Live",
    tone: "live",
  },
  {
    code: "P-01",
    href: "#p01",
    title: "Quant and Track: quantities and schedules from the model",
    chip: "Pilot",
  },
  {
    code: "L-01",
    href: "#l01",
    title: "Transit Intelligence: reachability for every Swiss station",
    chip: "Live",
    tone: "live",
  },
  {
    code: "A-01",
    href: "#a01",
    title: "An agent that builds dashboards, with a person at the gate",
    chip: "In use",
    tone: "live",
  },
  {
    code: "A-02",
    href: "#a02",
    title: "WebMCP: the page exposes its own tools",
    chip: "Demo",
    tone: "demo",
  },
  {
    code: "D-03",
    href: "#d03",
    title: "Model quantities to SAP, reviewed by a person",
    chip: "Delivered",
  },
  {
    code: "P-02",
    href: "#p02",
    title: "One identity across web, iframe and desktop add-in",
    chip: "Live",
    tone: "live",
  },
  {
    code: "C-01",
    href: "#c01",
    title: "Autodesk University 2025, the customer story",
    chip: "Published",
  },
  {
    code: "N-01",
    href: "#n01",
    title: "Extinction dynamics in plant–insect networks",
    chip: "Complete",
  },
  {
    code: "L-02",
    href: "#l02",
    title: "Zugvogel: DuckDB inside React Native apps",
    chip: "Beta",
  },
];

export function Register() {
  return (
    <Band className="pt-8 sm:pt-8 lg:pt-8">
      <Wrap>
        <SectionRule />
        <div className="grid grid-cols-1 gap-[1.6rem] sm:gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-16">
          <div>
            <h2 className="m-0 font-serif text-[2rem] font-normal leading-[1.1] tracking-[-0.01em] sm:text-[2.2rem] lg:text-[2.6rem]">
              Sheet register
            </h2>
            <p className="mt-4 mb-0 max-w-[24rem] text-ink-2">
              Filed by the kind of problem, not by industry. Role on most sheets: architect and lead
              engineer.
            </p>
          </div>
          <ul className="m-0 list-none border-t-2 border-ink p-0">
            {ENTRIES.map((e) => (
              <li key={e.code}>
                <a
                  href={e.href}
                  className="grid grid-cols-[3.2rem_1fr] items-baseline gap-x-4 gap-y-[0.3rem] border-b border-ink py-[0.95rem] hover:bg-paper-2 hover:text-ink sm:grid-cols-[4rem_1fr_auto]"
                >
                  <Label className="!text-ink">{e.code}</Label>
                  <span className="font-serif text-[1.2rem]">{e.title}</span>
                  <Chip tone={e.tone} className="col-start-2 justify-self-start sm:col-auto">
                    {e.chip}
                  </Chip>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </Band>
  );
}
