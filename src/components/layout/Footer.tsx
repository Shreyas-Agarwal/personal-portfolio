"use client";

import { usePathname } from "next/navigation";
import { RegMark, SectionRule, Stroke, Wrap } from "@/components/ui/sheet-marks";
import { getSheetMeta, REVISION } from "@/lib/sheet";
import { cn } from "@/lib/utils";

const EMAIL = "shreyas.agarwal31@gmail.com";
const GITHUB = "https://github.com/Shreyas-Agarwal";
const LINKEDIN = "https://www.linkedin.com/in/shreyasagarwal01/";

/** Closing band, shared by every page; the line above the contact links follows the sheet. */
export function Footer() {
  const pathname = usePathname();
  const meta = getSheetMeta(pathname);

  return (
    <footer
      id="contact"
      className={cn(
        "pt-14 pb-8 sm:pt-16 sm:pb-12 print:hidden",
        meta.footerRule ? "lg:pt-[5.5rem]" : "pt-16 lg:pt-24",
      )}
    >
      <Wrap>
        {meta.footerRule && <SectionRule />}
        <h2 className="max-w-[50rem] font-serif text-[2.3rem] font-normal leading-[1.1] tracking-[-0.015em] sm:text-[2.8rem] lg:text-[4rem] lg:leading-[1.08]">
          {meta.closing}
        </h2>

        <div className="mt-7 flex flex-col gap-3 sm:mt-[2.4rem] sm:flex-row sm:flex-wrap sm:items-center sm:gap-8">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex min-h-12 items-center justify-center bg-ink px-5 text-[0.88rem] font-semibold text-paper hover:text-signal sm:min-h-11 sm:px-[1.4rem] sm:text-[0.95rem]"
          >
            {EMAIL}
          </a>
          <div className="flex gap-3 sm:gap-8">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 flex-1 items-center justify-center border border-ink font-semibold hover:text-alert sm:min-h-11 sm:flex-none sm:border-0 sm:font-medium"
            >
              GitHub
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 flex-1 items-center justify-center border border-ink font-semibold hover:text-alert sm:min-h-11 sm:flex-none sm:border-0 sm:font-medium"
            >
              LinkedIn
            </a>
            <a
              href="/feed.xml"
              type="application/rss+xml"
              className="inline-flex min-h-12 flex-1 items-center justify-center border border-ink font-semibold hover:text-alert sm:min-h-11 sm:flex-none sm:border-0 sm:font-medium"
            >
              RSS
            </a>
          </div>
        </div>

        <div className="mt-12 flex items-center lg:mt-[4.5rem]">
          <Stroke className="flex-1" />
          <RegMark size={22} paper={false} className="ml-[0.4rem]" />
        </div>
        <div className="mt-[1.2rem] flex flex-col gap-[0.4rem] sm:flex-row sm:justify-between sm:gap-8 lg:mt-[1.4rem]">
          <span className="label">
            {meta.showCodeInFooter ? `Sheet ${meta.code} · ` : ""}Revision {REVISION}
          </span>
          <span className="label">Built as a system, not a portfolio</span>
        </div>
      </Wrap>
    </footer>
  );
}
