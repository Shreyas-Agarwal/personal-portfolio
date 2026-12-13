import { Label, SectionRule, Wrap } from "@/components/ui/sheet-marks";

const ROWS: Array<{ label: string; color?: string; body: React.ReactNode }> = [
  {
    label: "Building",
    body: "On-prem pipelines, and an analytics engine that runs in the browser.",
  },
  {
    label: "Dancing",
    color: "#8a3d12",
    body: "Salsa, on the social floor and in competition.",
  },
  {
    label: "Reading",
    color: "#3e1d47",
    body: "Fantasy, starting with the map at the front: who collects the taxes, and why the border sits there.",
  },
  {
    label: "Learning",
    body: (
      <>
        How to tell a story instead of explaining a system.{" "}
        <span className="hl">This page is practice.</span>
      </>
    ),
  },
];

export function Now() {
  return (
    <section className="border-b-[1.5px] border-ink py-16 lg:py-24">
      <Wrap>
        <SectionRule />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <Label>Now</Label>
            <h2 className="mt-[0.8rem] mb-0 font-serif text-[2rem] font-normal leading-[1.1] sm:text-[2.2rem] lg:text-[2.6rem]">
              What I’m doing this month
            </h2>
          </div>
          <dl className="m-0 grid grid-cols-[6rem_1fr] border-t-2 border-ink sm:grid-cols-[7rem_1fr] lg:grid-cols-[9rem_1fr]">
            {ROWS.map((r, i) => (
              <div key={r.label} className="contents">
                <dt
                  className={`label py-[1.2rem] ${i < ROWS.length - 1 ? "border-b border-ink" : ""}`}
                  style={r.color ? { color: r.color } : undefined}
                >
                  {r.label}
                </dt>
                <dd
                  className={`m-0 py-4 font-serif text-[1.2rem] lg:text-[1.35rem] ${i < ROWS.length - 1 ? "border-b border-ink" : ""}`}
                >
                  {r.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Wrap>
    </section>
  );
}
