import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Process node: an open circle. Pass `filled` for the yellow "in production" state. */
export function Node({
  variant = "open",
  className,
}: {
  variant?: "open" | "signal" | "not-built";
  className?: string;
}) {
  return (
    <i
      aria-hidden="true"
      className={cn(
        "node-mark",
        variant === "signal" && "bg-signal",
        variant === "not-built" && "border-dashed border-alert",
        className,
      )}
    />
  );
}

/** Decision gate: an open diamond. */
export function Gate({ className }: { className?: string }) {
  return <i aria-hidden="true" className={cn("gate-mark", className)} />;
}

/** Hatched, tapered stroke. */
export function Stroke({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("stroke-hatch", className)} />;
}

/** Registration mark: the crosshair-in-circle drawn on sheet corners. */
export function RegMark({
  className,
  size = 14,
  paper = true,
}: {
  className?: string;
  size?: number;
  paper?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      aria-hidden="true"
      className={cn(paper && "bg-paper", className)}
    >
      <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" />
      <path d="M7 0V14M0 7H14" stroke="currentColor" />
    </svg>
  );
}

/** Section divider: node, hatched stroke, gate. */
export function SectionRule({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "mb-[2.2rem] flex items-center gap-[0.7rem] sm:mb-12 sm:gap-[0.8rem]",
        className,
      )}
    >
      <Node />
      <Stroke className="flex-1" />
      <Gate />
    </div>
  );
}

/** Mono instrument label. */
export function Label({
  children,
  className,
  as: Tag = "span",
}: {
  children: ReactNode;
  className?: string;
  as?: "span" | "p" | "div" | "dt" | "figcaption";
}) {
  return <Tag className={cn("label", className)}>{children}</Tag>;
}

/** Page-width container: edge padding 20px phone, 32px tablet, 48px desktop. */
export function Wrap({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn("mx-auto px-5 sm:max-w-[60rem] sm:px-8 lg:max-w-[92rem] lg:px-12", className)}
    >
      {children}
    </div>
  );
}

/** A full-width band of the page with the standard vertical rhythm. */
export function Band({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-14 sm:py-16 lg:py-[5.5rem]", className)}>
      {children}
    </section>
  );
}

/** Status chip. `live` is yellow; `demo` is dashed red. */
export function Chip({
  tone,
  children,
  className,
}: {
  tone?: "live" | "demo";
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "chip whitespace-nowrap",
        tone === "live" && "bg-signal",
        tone === "demo" && "border-dashed border-alert text-alert",
        className,
      )}
    >
      {children}
    </span>
  );
}
