import Link from "next/link";
import { Band, Label, Node, SectionRule, Wrap } from "@/components/ui/sheet-marks";

const BASE = "/works/publications/architecture-of-information-systems";

const PARTS = [
  {
    part: "Part 1 · 6 min",
    title: "The Schema That Runs the Business Is Not the Schema That Explains It",
    href: `${BASE}/data/oltp-vs-olap`,
  },
  {
    part: "Part 2 · 6 min",
    title: "Your Application Code Is Not the System",
    href: `${BASE}/infrastructure/application-is-not-system`,
  },
];

export function WritingTeaser() {
  return (
    <Band>
      <Wrap>
        <SectionRule />
        <div className="grid grid-cols-1 gap-[2.6rem] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <Label>Sheet W-01 · Writing</Label>
            <h2 className="mt-[0.7rem] mb-[1.4rem] font-serif text-[2rem] font-normal leading-[1.12] tracking-[-0.01em] sm:mt-[0.8rem] sm:mb-0 sm:text-[2.2rem] sm:leading-[1.1] lg:text-[2.6rem]">
              Architecture of Information Systems
            </h2>
            <p className="mt-4 mb-0 hidden text-ink-2 sm:block">
              The ideas behind the work, written down once they had been tested in production.
            </p>
          </div>

          <div>
            <ul className="m-0 list-none border-t-2 border-ink p-0">
              {PARTS.map((p) => (
                <li key={p.href} className="border-b border-ink">
                  <Link
                    href={p.href}
                    className="block py-[1.1rem] hover:text-alert sm:flex sm:items-baseline sm:gap-4 sm:py-[1.6rem]"
                  >
                    <span className="label mb-[0.4rem] flex items-center gap-[0.6rem] sm:hidden">
                      <Node />
                      {p.part}
                    </span>
                    <Node className="hidden sm:inline-block" />
                    <span className="font-serif text-[1.3rem] leading-[1.3] sm:flex-1 sm:text-[1.4rem] sm:leading-[1.25] lg:text-[1.7rem]">
                      {p.title}
                    </span>
                    <span className="label hidden whitespace-nowrap sm:inline">{p.part}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/works/publications"
              className="mt-[1.6rem] inline-flex min-h-12 w-full items-center justify-center border border-ink px-[1.2rem] text-[0.95rem] font-semibold hover:text-alert sm:mt-[1.8rem] sm:min-h-11 sm:w-auto sm:px-[1.4rem]"
            >
              Open the engineering library →
            </Link>
          </div>
        </div>
      </Wrap>
    </Band>
  );
}
