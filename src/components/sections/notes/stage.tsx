import type { FieldNoteStage } from "@/lib/field-notes/types";

export const STAGES: Record<FieldNoteStage, { label: string; text: string; description: string }> =
  {
    seed: {
      label: "Seed",
      text: "text-note",
      description: "A first observation. It might be wrong.",
    },
    growing: {
      label: "Growing",
      text: "text-note",
      description: "Being tested against real work.",
    },
    grown: {
      label: "Grown",
      text: "text-pub",
      description: "Became a publication; the note links to it.",
    },
  };

export const STAGE_ORDER: FieldNoteStage[] = ["seed", "growing", "grown"];

/** Stage glyph: dashed ring (seed), half-filled ring (growing), filled tick (grown). */
export function StageGlyph({ stage, size = 12 }: { stage: FieldNoteStage; size?: number }) {
  const note = "var(--color-note)";
  const pub = "var(--color-pub)";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      aria-hidden="true"
      className="shrink-0"
      focusable="false"
    >
      {stage === "seed" && (
        <circle
          cx="7"
          cy="7"
          r="5.5"
          fill="none"
          stroke={note}
          strokeWidth="1.6"
          strokeDasharray="2.6 2.2"
        />
      )}
      {stage === "growing" && (
        <>
          <circle cx="7" cy="7" r="5.5" fill="none" stroke={note} strokeWidth="1.6" />
          <path d="M7 1.5 A5.5 5.5 0 0 0 7 12.5Z" fill={note} />
        </>
      )}
      {stage === "grown" && (
        <>
          <circle cx="7" cy="7" r="5.5" fill={pub} stroke={pub} strokeWidth="1.6" />
          <path
            d="M4.5 7.2L6.3 9L9.6 5.2"
            fill="none"
            stroke="var(--color-paper)"
            strokeWidth="1.5"
          />
        </>
      )}
    </svg>
  );
}

/** Short date, e.g. "8 Aug 2026". UTC so the day never shifts by timezone. */
export function formatNoteDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}
