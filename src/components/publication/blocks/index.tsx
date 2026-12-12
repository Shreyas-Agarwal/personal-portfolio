/**
 * Publication semantic blocks — Paper Insert Theme
 *
 * Styled as physical cream paper inserts (#ebe6da) with dark charcoal typography (#161616),
 * tying directly back to the visual language of the landing page (src/app/page.tsx).
 */

"use client";

import type { ReactNode } from "react";
import { plexMono, serif } from "@/lib/fonts";

// ─────────────────────────────────────────────────────────────────────────────
// Shared overrides — every block below renders on the cream paper-insert
// surface, but its children come straight from the dark-theme MDX primitives
// (mdx-primitives.tsx), which style tables and links for the charcoal desk
// background. Without these overrides, table headers/cells and links render
// in near-invisible light tones against the cream card.
// ─────────────────────────────────────────────────────────────────────────────

const PAPER_CHILD_OVERRIDES =
  "[&_table]:!text-[#161616] [&_thead]:!border-[#161616] [&_tr]:!border-[#161616] [&_th]:!text-[#161616] [&_td]:!text-[#161616] [&_a]:!text-[#c8102e] [&_a]:!border-[#c8102e]/40 [&_a:hover]:!text-[#c8102e] [&_a:hover]:!border-[#c8102e]";

// ─────────────────────────────────────────────────────────────────────────────
// Base block primitive — Paper Insert style
// ─────────────────────────────────────────────────────────────────────────────

interface BlockProps {
  label: string;
  marker: string;
  accentColor: string;
  borderColor: string;
  children: ReactNode;
  number?: number;
}

function SemanticBlock({ label, marker, accentColor, borderColor, children, number }: BlockProps) {
  return (
    <div
      className={`my-10 border-l-4 ${borderColor} bg-[#ebe6da] p-6  border border-[#161616] text-[#161616] [&_p]:!text-[#161616] [&_span]:!text-[#161616] [&_strong]:!text-[#161616] [&_em]:!text-[#161616] [&_li]:!text-[#161616] [&_code]:!bg-[#e0dacb] [&_code]:!text-[#c8102e] [&_code]:border [&_code]:border-[#161616] [&_code]:rounded [&_code]:px-1.5 [&_code]:py-0.5 ${PAPER_CHILD_OVERRIDES}`}
    >
      <div className="mb-3 flex items-center gap-2">
        <span
          className={`${plexMono.className} text-[9px] font-bold uppercase tracking-[0.22em] ${accentColor} !text-[#161616]`}
        >
          {marker}
          {number !== undefined ? ` ${String(number).padStart(2, "0")}` : ""} — {label}
        </span>
      </div>
      <div
        className={`${serif.className} text-[16px] leading-[1.85] text-[#161616] [&_p]:!text-[#161616] [&_span]:!text-[#161616] [&_strong]:!text-[#161616] [&_em]:!text-[#161616] ${PAPER_CHILD_OVERRIDES}`}
      >
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Process & Step — ordered architectural workflow / series
// ─────────────────────────────────────────────────────────────────────────────

export function Process({ children }: { children: ReactNode }) {
  return (
    <div className="my-10 space-y-4 border-l-2 border-[#161616] pl-4 md:pl-6 text-[#161616]">
      {children}
    </div>
  );
}

export function Step({ title, children, n }: { title?: string; children: ReactNode; n?: number }) {
  return (
    <div
      className={`my-4 border border-[#161616] bg-[#ebe6da] p-5  text-[#161616] [&_p]:!text-[#161616] [&_span]:!text-[#161616] [&_strong]:!text-[#161616] [&_code]:!bg-[#e0dacb] [&_code]:!text-[#c8102e] [&_code]:border [&_code]:border-[#161616] [&_code]:rounded [&_code]:px-1.5 [&_code]:py-0.5 ${PAPER_CHILD_OVERRIDES}`}
    >
      {title && (
        <div className="mb-2 flex items-center gap-2">
          <span
            className={`${plexMono.className} text-[9px] font-extrabold uppercase tracking-[0.2em] !text-[#c8102e]`}
          >
            {n !== undefined ? `STEP ${String(n).padStart(2, "0")}` : "STEP"}
          </span>
          <span className={`${serif.className} text-[15px] font-bold !text-[#161616]`}>
            — {title}
          </span>
        </div>
      )}
      <div
        className={`${serif.className} text-[15px] leading-relaxed text-[#161616] [&_p]:!text-[#161616] [&_span]:!text-[#161616] [&_strong]:!text-[#161616]`}
      >
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Observation — an empirical finding from the field
// ─────────────────────────────────────────────────────────────────────────────

export function Observation({ children, n }: { children: ReactNode; n?: number }) {
  return (
    <SemanticBlock
      label="Observation"
      marker="OBS"
      accentColor="!text-[#161616]"
      borderColor="border-[#c8102e]"
      number={n}
    >
      {children}
    </SemanticBlock>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Decision — an architectural decision record entry
// ─────────────────────────────────────────────────────────────────────────────

export function Decision({
  children,
  n,
  status,
}: {
  children: ReactNode;
  n?: number;
  status?: "proposed" | "accepted" | "superseded" | "deprecated";
}) {
  const statusLabel = status ? ` · ${status.toUpperCase()}` : "";

  return (
    <div
      className={`my-10 border border-[#161616] bg-[#ebe6da] p-6  border-l-4 border-violet-800 text-[#161616] [&_p]:!text-[#161616] [&_span]:!text-[#161616] [&_strong]:!text-[#161616] [&_em]:!text-[#161616] [&_code]:!bg-[#e0dacb] [&_code]:!text-[#c8102e] [&_code]:border [&_code]:border-[#161616] [&_code]:rounded [&_code]:px-1.5 [&_code]:py-0.5 ${PAPER_CHILD_OVERRIDES}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <span
          className={`${plexMono.className} text-[9px] font-bold uppercase tracking-[0.22em] !text-[#161616]`}
        >
          DEC{n !== undefined ? ` ${String(n).padStart(2, "0")}` : ""} — Decision{statusLabel}
        </span>
        {status && (
          <span
            className={`${plexMono.className} rounded px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] ${
              status === "accepted"
                ? "bg-emerald-800/15 !text-emerald-950 border border-emerald-800/40"
                : status === "superseded" || status === "deprecated"
                  ? "bg-stone-300/60 !text-stone-900 border border-stone-400/40"
                  : "bg-amber-800/15 !text-amber-950 border border-amber-800/40"
            }`}
          >
            {status}
          </span>
        )}
      </div>
      <div
        className={`${serif.className} text-[16px] leading-[1.85] text-[#161616] [&_p]:!text-[#161616] [&_span]:!text-[#161616] [&_strong]:!text-[#161616] [&_em]:!text-[#161616] ${PAPER_CHILD_OVERRIDES}`}
      >
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Evidence — supporting data or measurement
// ─────────────────────────────────────────────────────────────────────────────

export function Evidence({ children, n }: { children: ReactNode; n?: number }) {
  return (
    <SemanticBlock
      label="Evidence"
      marker="EVD"
      accentColor="!text-[#161616]"
      borderColor="border-emerald-700"
      number={n}
    >
      {children}
    </SemanticBlock>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Tradeoff — explicit trade-off analysis
// ─────────────────────────────────────────────────────────────────────────────

export function Tradeoff({
  children,
  gain,
  cost,
}: {
  children?: ReactNode;
  gain?: string;
  cost?: string;
}) {
  return (
    <div
      className={`my-10 border border-[#161616] bg-[#ebe6da] p-6  border-l-4 border-[#161616] text-[#161616] [&_p]:!text-[#161616] [&_span]:!text-[#161616] [&_strong]:!text-[#161616] [&_em]:!text-[#161616] [&_code]:!bg-[#e0dacb] [&_code]:!text-[#c8102e] [&_code]:border [&_code]:border-[#161616] [&_code]:rounded [&_code]:px-1.5 [&_code]:py-0.5 ${PAPER_CHILD_OVERRIDES}`}
    >
      <span
        className={`${plexMono.className} mb-4 block text-[9px] font-bold uppercase tracking-[0.22em] !text-[#161616]`}
      >
        TRD — Trade-off
      </span>

      {(gain || cost) && (
        <div className="mb-5 grid grid-cols-1 md:grid-cols-2 gap-0 border border-[#161616] bg-[#e0dacb]">
          <div className="border-b md:border-b-0 md:border-r border-[#161616] p-4">
            <span
              className={`${plexMono.className} mb-2 block text-[9px] font-extrabold uppercase tracking-[0.18em] !text-emerald-950`}
            >
              Gain
            </span>
            <p className={`${serif.className} text-sm leading-relaxed !text-[#161616]`}>{gain}</p>
          </div>
          <div className="p-4">
            <span
              className={`${plexMono.className} mb-2 block text-[9px] font-extrabold uppercase tracking-[0.18em] !text-[#c8102e]`}
            >
              Cost
            </span>
            <p className={`${serif.className} text-sm leading-relaxed !text-[#161616]`}>{cost}</p>
          </div>
        </div>
      )}

      {children && (
        <div
          className={`${serif.className} text-[16px] leading-[1.85] text-[#161616] [&_p]:!text-[#161616] [&_span]:!text-[#161616] [&_strong]:!text-[#161616] [&_em]:!text-[#161616] ${PAPER_CHILD_OVERRIDES}`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Callout — generic semantic callout
// ─────────────────────────────────────────────────────────────────────────────

type CalloutVariant = "note" | "warning" | "important" | "historical" | "constraint" | "failure";

const CALLOUT_VARIANTS: Record<CalloutVariant, { label: string; accent: string; border: string }> =
  {
    note: {
      label: "Note",
      accent: "!text-[#161616]",
      border: "border-[#161616]",
    },
    warning: {
      label: "Warning",
      accent: "!text-[#161616]",
      border: "border-amber-700",
    },
    important: {
      label: "Important",
      accent: "!text-[#161616]",
      border: "border-[#c8102e]",
    },
    historical: {
      label: "Historical Context",
      accent: "!text-[#161616]",
      border: "border-sky-700",
    },
    constraint: {
      label: "Constraint",
      accent: "!text-[#161616]",
      border: "border-orange-700",
    },
    failure: {
      label: "Failure Mode",
      accent: "!text-[#161616]",
      border: "border-[#c8102e]",
    },
  };

export function Callout({ type = "note", children }: { type?: string; children: ReactNode }) {
  const variant = (type && CALLOUT_VARIANTS[type as CalloutVariant]) || CALLOUT_VARIANTS.note;
  return (
    <SemanticBlock
      label={variant.label}
      marker="—"
      accentColor={variant.accent}
      borderColor={variant.border}
    >
      {children}
    </SemanticBlock>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Figure — numbered figure with caption
// ─────────────────────────────────────────────────────────────────────────────

export function Figure({
  n,
  title,
  caption,
  children,
}: {
  n?: number;
  title?: string;
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure
      className={`my-12 border border-[#161616] bg-[#ebe6da] p-6  text-[#161616] [&_p]:!text-[#161616] [&_span]:!text-[#161616] [&_code]:!bg-[#e0dacb] [&_code]:!text-[#c8102e] [&_code]:border [&_code]:border-[#161616] [&_code]:rounded [&_code]:px-1.5 [&_code]:py-0.5 ${PAPER_CHILD_OVERRIDES}`}
    >
      <div className="mb-4 border-b border-[#161616] pb-3">
        <span
          className={`${plexMono.className} text-[10px] font-bold uppercase tracking-[0.22em] !text-[#161616]`}
        >
          {n !== undefined ? `Figure ${n}` : "Figure"}
          {title ? ` — ${title}` : ""}
        </span>
      </div>

      <div className="overflow-x-auto text-[#161616]">{children}</div>

      {caption && (
        <figcaption className={`${serif.className} mt-3 text-xs italic !text-[#161616]`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function Reference({
  title,
  url,
  author,
  year,
}: {
  title: string;
  url?: string;
  author?: string;
  year?: string | number;
}) {
  return (
    <div
      className={`my-4 border border-[#161616] bg-[#ebe6da] p-4 text-xs text-[#161616] [&_p]:!text-[#161616] ${PAPER_CHILD_OVERRIDES}`}
    >
      <span className={`${serif.className} font-bold !text-[#161616]`}>{title}</span>
      {author && <span className={`${plexMono.className} ml-2 !text-[#161616]`}>by {author}</span>}
      {year && <span className={`${plexMono.className} ml-2 !text-[#161616]`}>({year})</span>}
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${plexMono.className} ml-3 font-bold !text-[#c8102e] underline hover:opacity-80`}
        >
          Source ↗
        </a>
      )}
    </div>
  );
}

export function Citation({ children }: { children: ReactNode }) {
  return (
    <span className={`${plexMono.className} text-[10px] text-[#c8102e] font-bold`}>
      [{children}]
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FormalNote — the equation an argument depends on, set apart from the argument
//
// Deliberately styled unlike every other block above: no cream fill, no solid
// border, no number. A dashed rule and a quiet glyph instead — closer to a
// footnote than a figure. The intent is that after two or three chapters, a
// reader recognizes this shape on sight as the part carrying the formal
// statement behind the prose, safe to skim or skip without losing the
// argument, without the page ever having to say so in words.
// ─────────────────────────────────────────────────────────────────────────────

export function FormalNote({ children }: { children: ReactNode }) {
  return (
    <div className="my-10 border border-dashed border-[#8a857a] p-6 [&_p]:text-[#3d3a34] [&_p]:mb-4 [&_p:last-child]:mb-0 [&_strong]:text-[#3d3a34] [&_em]:text-[#3d3a34] [&_li]:text-[#3d3a34]">
      <div className="mb-4 flex items-center gap-2.5">
        <span aria-hidden="true" className="text-[13px] leading-none text-[#c8102e]/55">
          ∴
        </span>
        <span
          className={`${plexMono.className} shrink-0 text-[9px] font-bold uppercase tracking-[0.24em] text-[#3d3a34]`}
        >
          In formal terms
        </span>
        <div className="h-px flex-1 bg-[#bdb8ab]" aria-hidden="true" />
      </div>
      <div className={`${serif.className} text-[15px] leading-[1.85] text-[#3d3a34]`}>
        {children}
      </div>
    </div>
  );
}

export function InteractiveDemo({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div
      className={`my-10 border border-[#161616] bg-[#ebe6da] p-6  text-[#161616] [&_p]:!text-[#161616] ${PAPER_CHILD_OVERRIDES}`}
    >
      {title && (
        <div className="mb-4 border-b border-[#161616] pb-2">
          <span
            className={`${plexMono.className} text-[10px] font-bold uppercase tracking-[0.2em] text-[#c8102e]`}
          >
            Interactive Demo — {title}
          </span>
        </div>
      )}
      <div>{children}</div>
    </div>
  );
}
