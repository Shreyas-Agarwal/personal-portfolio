import type { PublicationManifest } from "@/lib/publication/types";
import { countPrograms } from "./lib";

const OPACITY = [1, 0.8, 0.62, 0.46, 0.32, 0.18];

/** Opacity step for the nth program, so adjacent programs stay distinguishable. */
export function programOpacity(i: number): number {
  return OPACITY[Math.min(i, OPACITY.length - 1)];
}

/** One proportional bar: each publication is one unit, each program one segment. */
export function ProgramBar({
  publications,
  width,
  className,
}: {
  publications: PublicationManifest[];
  width: number;
  className?: string;
}) {
  const programs = countPrograms(publications);
  const total = publications.length || 1;
  const gap = 2;
  const usable = width - 2 - gap * (programs.length - 1);
  let x = 1;
  const label = `${publications.length} publications by research program: ${programs
    .map((p) => `${p.name} ${p.count}`)
    .join(", ")}.`;

  return (
    <svg
      viewBox={`0 0 ${width} 46`}
      width="100%"
      role="img"
      aria-label={label}
      className={className}
    >
      {programs.map((p, i) => {
        const w = (usable * p.count) / total;
        const x0 = x;
        x += w + gap;
        const dark = programOpacity(i) >= 0.6;
        return (
          <g key={p.name}>
            <rect
              x={x0}
              y={2}
              width={w}
              height={42}
              fill="var(--color-pub)"
              fillOpacity={programOpacity(i)}
              stroke="var(--color-pub)"
              strokeWidth="1.2"
            />
            <text
              x={x0 + w / 2}
              y={29}
              textAnchor="middle"
              style={{ fontFamily: "var(--font-plex-mono), monospace" }}
              fontSize="16"
              fill={dark ? "var(--color-paper)" : "var(--color-pub)"}
            >
              {p.count}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** One dot per publication on a month axis, from the first publication to the latest. */
export function PublicationTimeline({
  publications,
  width,
  height,
  className,
}: {
  publications: PublicationManifest[];
  width: number;
  height: number;
  className?: string;
}) {
  if (publications.length === 0) return null;
  const keys = publications.map((p) => {
    const d = new Date(p.date);
    return d.getUTCFullYear() * 12 + d.getUTCMonth();
  });
  const first = Math.min(...keys);
  const last = Math.max(...keys);
  const months: number[] = [];
  for (let k = first; k <= last; k++) months.push(k);

  const compact = width < 600;
  const left = compact ? 18 : 30;
  const right = width - (compact ? 10 : 10);
  const step = months.length > 1 ? (right - left - (compact ? 20 : 40)) / (months.length - 1) : 0;
  const x0 = left + (compact ? 10 : 20);
  const axisY = height - (compact ? 20 : 34);
  const r = compact ? 8 : 12;
  const pitch = r * 2 + (compact ? 3 : 4);

  const perMonth = new Map<number, number>();
  for (const k of keys) perMonth.set(k, (perMonth.get(k) ?? 0) + 1);

  const fmt = (k: number) => `${MONTHS[k % 12]} ${Math.floor(k / 12)}`;
  const label = `Publications per month from ${fmt(first)} to ${fmt(last)}: ${months
    .filter((k) => perMonth.get(k))
    .map((k) => `${perMonth.get(k)} in ${fmt(k)}`)
    .join(", ")}.`;

  // Label every month on wide axes; on narrow ones only the ends and every third.
  const showLabel = (i: number) => !compact || i === 0 || i === months.length - 1 || i % 3 === 0;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      role="img"
      aria-label={label}
      className={className}
    >
      <path
        d={`M${left} ${axisY} L${right} ${axisY}`}
        stroke="var(--color-ink)"
        strokeWidth="1.5"
      />
      {months.map((k, i) => {
        const x = x0 + step * i;
        const n = perMonth.get(k) ?? 0;
        return (
          <g key={k}>
            <path d={`M${x} ${axisY} V${axisY + 6}`} stroke="var(--color-ink)" />
            {showLabel(i) && (
              <text
                x={x}
                y={axisY + (compact ? 18 : 24)}
                textAnchor="middle"
                style={{ fontFamily: "var(--font-plex-mono), monospace" }}
                fontSize={compact ? 10 : 11}
                letterSpacing="1.2"
                fill="var(--color-ink-3)"
              >
                {MONTHS[k % 12]}
              </text>
            )}
            {Array.from({ length: n }, (_, j) => (
              <circle
                // biome-ignore lint/suspicious/noArrayIndexKey: dots are positional within a month
                key={j}
                className="fade-gate-fast"
                cx={x}
                cy={axisY - r - 4 - j * pitch}
                r={r}
                fill="var(--color-pub)"
                stroke="var(--color-pub)"
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
