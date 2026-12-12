type FigureProps = { className?: string };

/**
 * Lifecycle: field notes converge on a publication, which fans out into
 * articles. Illustrative: the six lines are a schematic, not a live count.
 * Drawn wide for tablet and desktop, and redrawn vertically for phone.
 */
export function LifecycleWide({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 760 240"
      width="100%"
      role="img"
      aria-label="Six field notes flow into one publication, which flows out into six articles. Notes are seeds, growing, or grown."
      className={className}
    >
      <text
        x="40"
        y="14"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="var(--color-note)"
      >
        FIELD NOTES
      </text>
      <text
        x="380"
        y="14"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="var(--color-pub)"
      >
        PUBLICATION
      </text>
      <text
        x="720"
        y="14"
        textAnchor="end"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        ARTICLES
      </text>
      <path
        className="draw-line delay-1"
        pathLength="1"
        d="M52 40 C200 40 240 125 360 125"
        fill="none"
        stroke="var(--color-note)"
        strokeWidth="1.2"
      />
      <path
        className="draw-line delay-2"
        pathLength="1"
        d="M52 74 C200 74 240 125 360 125"
        fill="none"
        stroke="var(--color-pub)"
        strokeWidth="1.8"
      />
      <path
        className="draw-line delay-3"
        pathLength="1"
        d="M52 108 C200 108 240 125 360 125"
        fill="none"
        stroke="var(--color-note)"
        strokeWidth="1.2"
      />
      <path
        className="draw-line delay-4"
        pathLength="1"
        d="M52 142 C200 142 240 125 360 125"
        fill="none"
        stroke="var(--color-note)"
        strokeWidth="1.2"
      />
      <path
        className="draw-line delay-5"
        pathLength="1"
        d="M52 176 C200 176 240 125 360 125"
        fill="none"
        stroke="var(--color-note)"
        strokeWidth="1.2"
      />
      <path
        className="draw-line delay-6"
        pathLength="1"
        d="M52 210 C200 210 240 125 360 125"
        fill="none"
        stroke="var(--color-note)"
        strokeWidth="1.2"
      />
      <path
        className="draw-out-fast"
        pathLength="1"
        d="M400 125 L470 125"
        stroke="var(--color-pub)"
        strokeWidth="3"
        fill="none"
      />
      <path
        className="draw-line delay-1"
        pathLength="1"
        d="M470 125 C560 125 600 40 690 40"
        fill="none"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <path
        className="draw-line delay-2"
        pathLength="1"
        d="M470 125 C560 125 600 74 690 74"
        fill="none"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <path
        className="draw-line delay-3"
        pathLength="1"
        d="M470 125 C560 125 600 108 690 108"
        fill="none"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <path
        className="draw-line delay-4"
        pathLength="1"
        d="M470 125 C560 125 600 142 690 142"
        fill="none"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <path
        className="draw-line delay-5"
        pathLength="1"
        d="M470 125 C560 125 600 176 690 176"
        fill="none"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <path
        className="draw-line delay-6"
        pathLength="1"
        d="M470 125 C560 125 600 210 690 210"
        fill="none"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <circle
        cx="40"
        cy="40"
        r="7"
        fill="var(--color-paper)"
        stroke="var(--color-note)"
        strokeWidth="1.6"
        strokeDasharray="3 2.4"
      />
      <circle
        cx="40"
        cy="74"
        r="7"
        fill="var(--color-pub)"
        stroke="var(--color-pub)"
        strokeWidth="1.6"
      />
      <circle
        cx="40"
        cy="108"
        r="7"
        fill="var(--color-paper)"
        stroke="var(--color-note)"
        strokeWidth="1.6"
        strokeDasharray="3 2.4"
      />
      <g className="lifecycle-grow">
        <circle
          cx="40"
          cy="142"
          r="7"
          fill="var(--color-paper)"
          stroke="var(--color-note)"
          strokeWidth="1.6"
        />
        <path d="M40 135 A7 7 0 0 0 40 149Z" fill="var(--color-note)" />
      </g>
      <g className="lifecycle-grow">
        <circle
          cx="40"
          cy="176"
          r="7"
          fill="var(--color-paper)"
          stroke="var(--color-note)"
          strokeWidth="1.6"
        />
        <path d="M40 169 A7 7 0 0 0 40 183Z" fill="var(--color-note)" />
      </g>
      <circle
        cx="40"
        cy="210"
        r="7"
        fill="var(--color-paper)"
        stroke="var(--color-note)"
        strokeWidth="1.6"
        strokeDasharray="3 2.4"
      />
      <g className="fade-gate-fast">
        <path
          d="M380 100 L405 125 L380 150 L355 125Z"
          fill="var(--color-pub-tint)"
          stroke="var(--color-pub)"
          strokeWidth="2"
        />
      </g>
      <rect
        x="690"
        y="31"
        width="30"
        height="18"
        fill="var(--color-art-tint)"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <text
        x="705"
        y="44"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        1
      </text>
      <rect
        x="690"
        y="65"
        width="30"
        height="18"
        fill="var(--color-art-tint)"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <text
        x="705"
        y="78"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        2
      </text>
      <rect
        x="690"
        y="99"
        width="30"
        height="18"
        fill="var(--color-art-tint)"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <text
        x="705"
        y="112"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        3
      </text>
      <rect
        x="690"
        y="133"
        width="30"
        height="18"
        fill="var(--color-art-tint)"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <text
        x="705"
        y="146"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        4
      </text>
      <rect
        x="690"
        y="167"
        width="30"
        height="18"
        fill="var(--color-art-tint)"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <text
        x="705"
        y="180"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        5
      </text>
      <rect
        x="690"
        y="201"
        width="30"
        height="18"
        fill="var(--color-art-tint)"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <text
        x="705"
        y="214"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        6
      </text>
      <text
        x="380"
        y="176"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="var(--color-pub)"
      >
        A SERIES
      </text>
      <text
        x="380"
        y="192"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="var(--color-pub)"
      >
        OF PARTS
      </text>
    </svg>
  );
}

export function LifecycleNarrow({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 350 400"
      width="100%"
      role="img"
      aria-label="Six field notes flow into one publication, which flows out into six articles."
      className={className}
    >
      <text
        x="0"
        y="14"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="var(--color-note)"
      >
        FIELD NOTES
      </text>
      <path
        className="draw-line delay-1"
        pathLength="1"
        d="M24 40 C24 110 175 100 175 160"
        fill="none"
        stroke="var(--color-note)"
        strokeWidth="1.3"
      />
      <path
        className="draw-line delay-2"
        pathLength="1"
        d="M84 40 C84 110 175 100 175 160"
        fill="none"
        stroke="var(--color-pub)"
        strokeWidth="1.3"
      />
      <path
        className="draw-line delay-3"
        pathLength="1"
        d="M144 40 C144 110 175 100 175 160"
        fill="none"
        stroke="var(--color-note)"
        strokeWidth="1.3"
      />
      <path
        className="draw-line delay-4"
        pathLength="1"
        d="M204 40 C204 110 175 100 175 160"
        fill="none"
        stroke="var(--color-note)"
        strokeWidth="1.3"
      />
      <path
        className="draw-line delay-5"
        pathLength="1"
        d="M264 40 C264 110 175 100 175 160"
        fill="none"
        stroke="var(--color-note)"
        strokeWidth="1.3"
      />
      <path
        className="draw-line delay-6"
        pathLength="1"
        d="M324 40 C324 110 175 100 175 160"
        fill="none"
        stroke="var(--color-note)"
        strokeWidth="1.3"
      />
      <path
        className="draw-out-fast"
        pathLength="1"
        d="M175 190 L175 222"
        stroke="var(--color-pub)"
        strokeWidth="3"
        fill="none"
      />
      <path
        className="draw-line delay-1"
        pathLength="1"
        d="M175 222 C175 290 24 280 24 338"
        fill="none"
        stroke="var(--color-art)"
        strokeWidth="1.3"
      />
      <path
        className="draw-line delay-2"
        pathLength="1"
        d="M175 222 C175 290 84 280 84 338"
        fill="none"
        stroke="var(--color-art)"
        strokeWidth="1.3"
      />
      <path
        className="draw-line delay-3"
        pathLength="1"
        d="M175 222 C175 290 144 280 144 338"
        fill="none"
        stroke="var(--color-art)"
        strokeWidth="1.3"
      />
      <path
        className="draw-line delay-4"
        pathLength="1"
        d="M175 222 C175 290 204 280 204 338"
        fill="none"
        stroke="var(--color-art)"
        strokeWidth="1.3"
      />
      <path
        className="draw-line delay-5"
        pathLength="1"
        d="M175 222 C175 290 264 280 264 338"
        fill="none"
        stroke="var(--color-art)"
        strokeWidth="1.3"
      />
      <path
        className="draw-line delay-6"
        pathLength="1"
        d="M175 222 C175 290 324 280 324 338"
        fill="none"
        stroke="var(--color-art)"
        strokeWidth="1.3"
      />
      <circle
        cx="24"
        cy="40"
        r="8"
        fill="var(--color-paper)"
        stroke="var(--color-note)"
        strokeWidth="1.6"
        strokeDasharray="3 2.4"
      />
      <circle
        cx="84"
        cy="40"
        r="8"
        fill="var(--color-pub)"
        stroke="var(--color-pub)"
        strokeWidth="1.6"
      />
      <circle
        cx="144"
        cy="40"
        r="8"
        fill="var(--color-paper)"
        stroke="var(--color-note)"
        strokeWidth="1.6"
        strokeDasharray="3 2.4"
      />
      <g className="lifecycle-grow">
        <circle
          cx="204"
          cy="40"
          r="8"
          fill="var(--color-paper)"
          stroke="var(--color-note)"
          strokeWidth="1.6"
        />
        <path d="M204 32 A8 8 0 0 0 204 48Z" fill="var(--color-note)" />
      </g>
      <g className="lifecycle-grow">
        <circle
          cx="264"
          cy="40"
          r="8"
          fill="var(--color-paper)"
          stroke="var(--color-note)"
          strokeWidth="1.6"
        />
        <path d="M264 32 A8 8 0 0 0 264 48Z" fill="var(--color-note)" />
      </g>
      <circle
        cx="324"
        cy="40"
        r="8"
        fill="var(--color-paper)"
        stroke="var(--color-note)"
        strokeWidth="1.6"
        strokeDasharray="3 2.4"
      />
      <g className="fade-gate-fast">
        <path
          d="M175 160 L205 190 L175 220 L145 190Z"
          fill="var(--color-pub-tint)"
          stroke="var(--color-pub)"
          strokeWidth="2"
        />
      </g>
      <text
        x="218"
        y="194"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="var(--color-pub)"
      >
        PUBLICATION
      </text>
      <rect
        x="10"
        y="338"
        width="28"
        height="22"
        fill="var(--color-art-tint)"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <text
        x="24"
        y="354"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        1
      </text>
      <rect
        x="70"
        y="338"
        width="28"
        height="22"
        fill="var(--color-art-tint)"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <text
        x="84"
        y="354"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        2
      </text>
      <rect
        x="130"
        y="338"
        width="28"
        height="22"
        fill="var(--color-art-tint)"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <text
        x="144"
        y="354"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        3
      </text>
      <rect
        x="190"
        y="338"
        width="28"
        height="22"
        fill="var(--color-art-tint)"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <text
        x="204"
        y="354"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        4
      </text>
      <rect
        x="250"
        y="338"
        width="28"
        height="22"
        fill="var(--color-art-tint)"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <text
        x="264"
        y="354"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        5
      </text>
      <rect
        x="310"
        y="338"
        width="28"
        height="22"
        fill="var(--color-art-tint)"
        stroke="var(--color-art)"
        strokeWidth="1.4"
      />
      <text
        x="324"
        y="354"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        6
      </text>
      <text
        x="0"
        y="392"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="var(--color-art)"
      >
        ARTICLES · ONE PER PART
      </text>
    </svg>
  );
}
