import { Band, Label, SectionRule, Wrap } from "@/components/ui/sheet-marks";
import { cn } from "@/lib/utils";

const AU_URL =
  "https://www.autodesk.com/autodesk-university/class/DLFs-Journey-Toward-Smarter-Faster-Sharper-Construction-Delivery-Across-a-50-Million-Square-Foot-Portfolio-2025";

const STATS: Array<{ value: React.ReactNode; label: string }> = [
  { value: "7", label: "Projects live on ACC" },
  { value: <span className="hl">1,700+</span>, label: "Users onboarded" },
  { value: "65,000+", label: "Forms" },
  { value: "~50M", label: "sq ft portfolio" },
];

export function CustomerStory() {
  return (
    <Band id="c01" className="pt-8 sm:pt-8 lg:pt-8">
      <Wrap>
        <SectionRule />
        <div className="grid grid-cols-1 gap-8 sm:gap-[2.6rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
          <div>
            <Label>Sheet C-01 · Consulting</Label>
            <h2 className="mt-[0.8rem] mb-[1.2rem] font-serif text-[2rem] font-normal leading-[1.1] tracking-[-0.01em] sm:text-[2.2rem] lg:text-[2.6rem]">
              A customer story, told by the customer
            </h2>
            <p className="mb-4 font-serif text-[1.2rem] leading-[1.4] sm:text-[1.3rem] lg:text-[1.45rem]">
              DLF’s head of digital transformation presented their move to Autodesk Construction
              Cloud at Autodesk University 2025.
            </p>
            <p className="mb-[1.8rem] font-serif text-[1.2rem] leading-[1.4] text-ink-2 sm:text-[1.3rem] lg:text-[1.45rem]">
              5D VDC was the implementation partner. I was on the core team for the process
              digitalisation and the analytics.
            </p>
            <a
              href={AU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center border border-ink px-[1.2rem] text-[0.95rem] font-semibold hover:text-alert sm:min-h-11 sm:w-auto sm:px-[1.4rem]"
            >
              Read the class page →
            </a>
          </div>

          <div>
            <div className="grid grid-cols-2 border border-ink">
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  className={cn(
                    "border-ink p-[1.1rem] sm:p-[1.6rem]",
                    i % 2 === 1 && "border-l",
                    i >= 2 && "border-t",
                  )}
                >
                  <div className="font-serif text-[2.1rem] leading-none sm:text-[2.5rem] lg:text-[3rem]">
                    {s.value}
                  </div>
                  <Label as="div" className="mt-[0.6rem]">
                    {s.label}
                  </Label>
                </div>
              ))}
            </div>
            <Label as="p" className="mt-[0.9rem]">
              Figures from DLF’s own presentation, AU 2025
            </Label>
          </div>
        </div>
      </Wrap>
    </Band>
  );
}
