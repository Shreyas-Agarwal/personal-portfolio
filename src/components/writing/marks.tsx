import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { WRITING_KINDS, type WritingKind } from "@/lib/writing-kinds";

/** Kind pill: mono uppercase label in the kind's colour on its tint. */
export function Pill({
  kind,
  children,
  className,
}: {
  kind?: WritingKind;
  children: ReactNode;
  className?: string;
}) {
  const k = kind ? WRITING_KINDS[kind] : null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[0.45rem] whitespace-nowrap border px-[0.7rem] py-[0.12rem] font-mono text-[0.7rem] uppercase tracking-[0.08em]",
        k ? [k.text, k.border, k.tint] : "border-ink bg-signal text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Quiet topic tag. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap border border-tag-line px-[0.55rem] py-[0.05rem] text-[0.8rem] text-ink-2",
        className,
      )}
    >
      {children}
    </span>
  );
}
