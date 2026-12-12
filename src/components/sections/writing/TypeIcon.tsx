import { cn } from "@/lib/utils";

const PATHS: Record<string, string> = {
  essay: "M2 4H14M2 8H14M2 12H9",
  research: "M2 5H12V14H2Z M5 2H14V11",
  "adr-collection": "M2 2H14V14H2Z M2 8H14 M8 2V14",
  "research-note": "M3 2H10L13 5V14H3Z M10 2V5H13",
  "research-series": "M2 5H12V14H2Z M5 2H14V11",
  "architecture-note": "M2 2H14V14H2Z M2 8H14 M8 2V14",
  "architecture-notes": "M2 2H14V14H2Z M2 8H14 M8 2V14",
};

/** Small glyph for a publication's document type, drawn in the publication colour. */
export function TypeIcon({
  type,
  size = 14,
  className,
}: {
  type: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="var(--color-pub)"
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      {type === "case-study" ? (
        <>
          <circle cx="8" cy="8" r="6" />
          <circle cx="8" cy="8" r="1.6" fill="var(--color-pub)" />
        </>
      ) : (
        <path d={PATHS[type] ?? PATHS["research-note"]} />
      )}
    </svg>
  );
}
