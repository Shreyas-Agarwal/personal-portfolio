/** Figures for the About page: one hero line per layout, and one per chapter. */

type FigureProps = { className?: string };

export function HeroWide({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 1400 280"
      width="100%"
      role="img"
      aria-label="Two paths, a lead and a follow, weave across the page, crossing at moments of tension and release."
      className={className}
    >
      <path
        className="about-line"
        pathLength="1"
        d="M0 140 C 150 30, 300 250, 450 140 S 750 30, 900 140 S 1200 250, 1400 140"
        fill="none"
        stroke="#161616"
        strokeWidth="2"
      />
      <path
        className="about-line about-delay-2"
        pathLength="1"
        d="M0 140 C 150 250, 300 30, 450 140 S 750 250, 900 140 S 1200 30, 1400 140"
        fill="none"
        stroke="#d4672a"
        strokeWidth="3.5"
      />
      <circle cx="450" cy="140" r="9" fill="#f4f1ea" stroke="#161616" strokeWidth="1.5" />
      <circle cx="900" cy="140" r="9" fill="#f4f1ea" stroke="#161616" strokeWidth="1.5" />
      <g
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.3"
        fill="#5f5b53"
      >
        <text x="450" y="190" textAnchor="middle">
          TENSION
        </text>
        <text x="900" y="190" textAnchor="middle">
          RELEASE
        </text>
        <text x="0" y="272">
          LEAD
        </text>
        <text x="0" y="20" fill="#d4672a">
          FOLLOW
        </text>
      </g>
    </svg>
  );
}

export function HeroMedium({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 920 280"
      width="100%"
      role="img"
      aria-label="Two paths, a lead and a follow, weave across the page, crossing at moments of tension and release."
      className={className}
    >
      <path
        className="about-line"
        pathLength="1"
        d="M0 140 C 150 30, 300 250, 450 140 S 750 30, 900 140 S 1200 250, 1400 140"
        fill="none"
        stroke="#161616"
        strokeWidth="2"
      />
      <path
        className="about-line about-delay-2"
        pathLength="1"
        d="M0 140 C 150 250, 300 30, 450 140 S 750 250, 900 140 S 1200 30, 1400 140"
        fill="none"
        stroke="#d4672a"
        strokeWidth="3.5"
      />
      <circle cx="450" cy="140" r="9" fill="#f4f1ea" stroke="#161616" strokeWidth="1.5" />
      <circle cx="900" cy="140" r="9" fill="#f4f1ea" stroke="#161616" strokeWidth="1.5" />
      <g
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.3"
        fill="#5f5b53"
      >
        <text x="450" y="190" textAnchor="middle">
          TENSION
        </text>
        <text x="900" y="190" textAnchor="end">
          RELEASE
        </text>
        <text x="0" y="272">
          LEAD
        </text>
        <text x="0" y="20" fill="#d4672a">
          FOLLOW
        </text>
      </g>
    </svg>
  );
}

export function HeroNarrow({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 470 280"
      width="100%"
      role="img"
      aria-label="Two paths, a lead and a follow, weave across the page, crossing at moments of tension and release."
      className={className}
    >
      <path
        className="about-line"
        pathLength="1"
        d="M0 140 C 150 30, 300 250, 450 140 S 750 30, 900 140 S 1200 250, 1400 140"
        fill="none"
        stroke="#161616"
        strokeWidth="2"
      />
      <path
        className="about-line about-delay-2"
        pathLength="1"
        d="M0 140 C 150 250, 300 30, 450 140 S 750 250, 900 140 S 1200 30, 1400 140"
        fill="none"
        stroke="#d4672a"
        strokeWidth="3.5"
      />
      <circle cx="450" cy="140" r="9" fill="#f4f1ea" stroke="#161616" strokeWidth="1.5" />
      <circle cx="900" cy="140" r="9" fill="#f4f1ea" stroke="#161616" strokeWidth="1.5" />
      <g
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="18"
        letterSpacing="1"
        fill="#5f5b53"
      >
        <text x="440" y="200" textAnchor="end">
          TENSION
        </text>
        <text x="0" y="272">
          LEAD
        </text>
        <text x="0" y="20" fill="#d4672a">
          FOLLOW
        </text>
      </g>
    </svg>
  );
}

export function Movement({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 640 460"
      width="100%"
      role="img"
      aria-label="Footwork traced from above: two sets of steps spiral around each other."
      className={className}
    >
      <g fill="none" strokeLinecap="round">
        <path
          className="about-line"
          pathLength="1"
          d="M120 400 C 60 300, 160 200, 260 240 S 420 380, 470 280 S 420 90, 300 110 S 150 200, 230 260 S 420 230, 520 150"
          stroke="#161616"
          strokeWidth="2"
        />
        <path
          className="about-line about-delay-2"
          pathLength="1"
          d="M180 420 C 140 320, 230 240, 320 280 S 470 380, 520 300 S 470 70, 340 80 S 180 160, 260 230 S 460 200, 580 110"
          stroke="#d4672a"
          strokeWidth="3.5"
        />
      </g>
      <g className="about-sway">
        <ellipse cx="520" cy="150" rx="10" ry="16" fill="#161616" transform="rotate(30 520 150)" />
        <ellipse cx="580" cy="110" rx="10" ry="16" fill="#d4672a" transform="rotate(40 580 110)" />
      </g>
      <text
        x="0"
        y="450"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.3"
        fill="#8a3d12"
      >
        FIG. A-1 · FOUR MINUTES, SEEN FROM ABOVE
      </text>
    </svg>
  );
}

export function Ecology({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 640 400"
      width="100%"
      role="img"
      aria-label="Plants above, insects below, linked by visits. One insect disappears, and two plants that depended only on it disappear after it."
      className={className}
    >
      <g stroke="#4a7a34" strokeOpacity=".55" strokeWidth="1.3">
        <path d="M60 80L80 320M60 80L200 320M140 80L80 320M140 80L320 320M220 80L200 320M220 80L440 320M380 80L440 320M380 80L560 320M460 80L560 320M460 80L440 320M540 80L560 320M540 80L320 320" />
      </g>
      <g className="about-fade">
        <path
          d="M300 80L320 320M140 80L320 320M540 80L320 320"
          stroke="#c8102e"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
        <circle cx="320" cy="320" r="13" fill="#e2ead8" stroke="#c8102e" strokeWidth="2" />
      </g>
      <g className="about-fade about-late">
        <circle cx="300" cy="80" r="13" fill="#4a7a34" />
      </g>
      <g fill="#4a7a34">
        <circle cx="60" cy="80" r="13" />
        <circle cx="140" cy="80" r="13" />
        <circle cx="220" cy="80" r="13" />
        <circle cx="380" cy="80" r="13" />
        <circle cx="460" cy="80" r="13" />
        <circle cx="540" cy="80" r="13" />
      </g>
      <g fill="#e2ead8" stroke="#161616" strokeWidth="1.6">
        <circle cx="80" cy="320" r="11" />
        <circle cx="200" cy="320" r="11" />
        <circle cx="440" cy="320" r="11" />
        <circle cx="560" cy="320" r="11" />
      </g>
      <g
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.3"
      >
        <text x="0" y="40" fill="#2f5420">
          PLANTS
        </text>
        <text x="0" y="370" fill="#2f5420">
          POLLINATORS
        </text>
        <text x="340" y="360" fill="#c8102e">
          ONE GOES, AND SO DOES A PLANT
        </text>
      </g>
    </svg>
  );
}

export function Cities({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 640 400"
      width="100%"
      role="img"
      aria-label="A train graph: stations down the side, time across, trains as parallel diagonal lines leaving at exact intervals."
      className={className}
    >
      <g stroke="#161616" strokeOpacity=".3" strokeWidth="1">
        <path d="M110 60H630M110 150H630M110 240H630M110 330H630" />
      </g>
      <g
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.1"
        fill="#123d73"
      >
        <text x="0" y="64">
          ZÜRICH HB
        </text>
        <text x="0" y="154">
          AARAU
        </text>
        <text x="0" y="244">
          OLTEN
        </text>
        <text x="0" y="334">
          BERN
        </text>
      </g>
      <g fill="none" stroke="#1c5aa6" strokeWidth="3">
        <path
          className="about-line"
          pathLength="1"
          d="M130 60L230 150L240 150L310 240L320 240L400 330"
        />
        <path
          className="about-line about-delay-2"
          pathLength="1"
          d="M250 60L350 150L360 150L430 240L440 240L520 330"
        />
        <path
          className="about-line about-delay-3"
          pathLength="1"
          d="M370 60L470 150L480 150L550 240L560 240L630 330"
        />
      </g>
      <path
        className="about-line about-delay-4"
        pathLength="1"
        d="M180 330L260 240L270 240L340 150L350 150L450 60"
        fill="none"
        stroke="#161616"
        strokeWidth="2"
        strokeDasharray="1 0"
      />
      <g
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.3"
        fill="#123d73"
      >
        <text x="110" y="385">
          TIME →
        </text>
        <text x="630" y="385" textAnchor="end">
          EVERY 30 MINUTES, TO THE SECOND
        </text>
      </g>
    </svg>
  );
}

export function Fiction({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 640 420"
      width="100%"
      role="img"
      aria-label="An invented map: contour lines, a river, a border and a road between two towns."
      className={className}
    >
      <g fill="none" stroke="#6a3577" strokeOpacity=".45" strokeWidth="1.2">
        <path
          className="about-sway"
          d="M150 210 C150 120 300 90 360 140 C420 190 400 300 300 310 C200 320 150 290 150 210Z"
        />
        <path d="M190 210 C190 150 290 130 330 165 C370 200 355 270 295 275 C235 280 190 260 190 210Z" />
        <path d="M235 210 C235 180 280 170 300 188 C320 206 312 240 285 242 C258 244 235 232 235 210Z" />
      </g>
      <path
        d="M0 360 C120 330 200 380 320 350 S520 300 640 330"
        fill="none"
        stroke="#1c5aa6"
        strokeWidth="3"
      />
      <path
        d="M470 0 C450 120 520 200 480 280 S500 380 470 420"
        fill="none"
        stroke="#161616"
        strokeWidth="1.5"
        strokeDasharray="7 5"
      />
      <path
        className="about-line"
        pathLength="1"
        d="M90 120 C200 60 380 40 560 150"
        fill="none"
        stroke="#6a3577"
        strokeWidth="2.4"
        strokeDasharray="1 0"
      />
      <rect x="80" y="110" width="20" height="20" fill="#6a3577" />
      <rect x="550" y="140" width="20" height="20" fill="#6a3577" />
      <g
        style={{ fontFamily: "Newsreader, Georgia, serif" }}
        fontStyle="italic"
        fontSize="17"
        fill="#3e1d47"
      >
        <text x="50" y="100">
          Old Toll
        </text>
        <text x="520" y="190">
          The Border Market
        </text>
        <text x="20" y="396">
          who collects the taxes here?
        </text>
      </g>
      <text
        x="482"
        y="40"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        BORDER · WHY HERE?
      </text>
    </svg>
  );
}
