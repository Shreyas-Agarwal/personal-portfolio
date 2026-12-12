import type { ReactNode } from "react";
import { Chip, Label, RegMark, Stroke } from "@/components/ui/sheet-marks";

interface ArticleCardProps {
  id: string;
  sheet: string;
  chip: { label: string; tone?: "live" | "demo" };
  title: string;
  body: string;
  /** A single headline number, with what it measures */
  metric?: { headline: ReactNode; caption: string };
  figure?: { wide: ReactNode; narrow: ReactNode; caption: string };
}

/** A half-width sheet: status chip, title, one paragraph, optional metric and figure. */
export function ArticleCard({ id, sheet, chip, title, body, metric, figure }: ArticleCardProps) {
  return (
    <article
      id={id}
      className="relative border border-ink bg-paper p-[1.4rem] sm:p-[1.8rem] lg:p-[2.2rem]"
    >
      <RegMark className="absolute -top-[7px] -right-[7px]" />
      <Stroke className="mb-[1.4rem] w-[40%]" />
      <div className="flex items-baseline justify-between gap-4">
        <Label>{sheet}</Label>
        <Chip tone={chip.tone}>{chip.label}</Chip>
      </div>
      <h3 className="mt-[0.7rem] mb-4 font-serif text-[1.55rem] font-normal leading-[1.1] tracking-[-0.01em] sm:text-[1.7rem] lg:text-[2rem]">
        {title}
      </h3>
      <p className="m-0 text-[1.02rem] text-ink-2">{body}</p>

      {metric && (
        <div className="mt-[1.4rem] border-t border-ink pt-[1.1rem]">
          <div className="font-serif text-[2.1rem] leading-[1.05] sm:text-[2.5rem] lg:text-[3rem]">
            {metric.headline}
          </div>
          <Label as="div" className="mt-[0.4rem]">
            {metric.caption}
          </Label>
        </div>
      )}

      {figure && (
        <figure className="m-0 mt-[1.8rem] border-t border-ink pt-[1.4rem]">
          <div className="sm:hidden">{figure.narrow}</div>
          <div className="hidden sm:block">{figure.wide}</div>
          <Label as="figcaption" className="mt-[0.7rem] block">
            {figure.caption}
          </Label>
        </figure>
      )}
    </article>
  );
}
