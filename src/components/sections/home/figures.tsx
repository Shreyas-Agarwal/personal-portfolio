import Link from "next/link";

/**
 * Figures for the home page. Each is drawn once per layout (wide = tablet and
 * desktop, narrow = phone) and swapped with CSS, because the phone versions are
 * redrawn vertically rather than scaled down.
 */

type FigureProps = { className?: string };

type FlowKind = "desktop" | "tablet" | "phone";

/** Forty-nine raw lines converging on one gate. */
function FlowLines({ kind }: { kind: FlowKind }) {
  const N = 49;
  return (
    <>
      {Array.from({ length: N }, (_, i) => {
        const k = i % 7;
        const delay = k === 0 ? "" : `delay-${k}`;
        if (kind === "phone") {
          const x = 14 + i * (314 / (N - 1));
          const xx = 171 + (x - 171) * 0.03;
          return (
            <path
              key={x}
              pathLength={1}
              className={`draw-line ${delay}`}
              d={`M${x.toFixed(1)} 24 C ${x.toFixed(1)} 90, ${xx.toFixed(1)} 120, ${xx.toFixed(1)} 180`}
              fill="none"
              stroke="#161616"
              strokeOpacity=".4"
              strokeWidth="1"
            />
          );
        }
        const y = 30 + i * (190 / (N - 1));
        const yy = 125 + (y - 125) * 0.03;
        const [c1, c2, end] = kind === "desktop" ? [380, 540, 790] : [190, 270, 400];
        return (
          <path
            key={y}
            pathLength={1}
            className={`draw-line ${delay}`}
            d={`M0 ${y.toFixed(1)} C ${c1} ${y.toFixed(1)}, ${c2} ${yy.toFixed(1)}, ${end} ${yy.toFixed(1)}`}
            fill="none"
            stroke="#161616"
            strokeOpacity=".4"
            strokeWidth="1"
          />
        );
      })}
    </>
  );
}

export function FlowWide({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 1400 260"
      width="100%"
      role="img"
      aria-label="Forty-nine lines of raw data converge through a gate into a single line: 3 GB in, 60 MB out."
      className={className}
    >
      <FlowLines kind="desktop" />
      <path
        className="draw-out"
        pathLength="1"
        d="M790 125 L1385 125"
        stroke="#161616"
        strokeWidth="7"
        fill="none"
      />
      <path
        className="draw-out"
        pathLength="1"
        d="M790 125 L1385 125"
        stroke="#ffd100"
        strokeWidth="3.5"
        fill="none"
      />
      <g className="fade-gate">
        <path
          d="M790 106 L809 125 L790 144 L771 125Z"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.6"
        />
        <circle cx="1392" cy="125" r="7" fill="#f4f1ea" stroke="#161616" strokeWidth="1.4" />
        <path d="M1392 113V137M1380 125H1404" stroke="#161616" strokeWidth="1.2" />
      </g>
      <g
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.3"
        fill="#5f5b53"
      >
        <text x="0" y="14">
          EVERY TABLE, EVERY COLUMN, EVERY HOUR
        </text>
        <text x="1385" y="170" textAnchor="end">
          ONLY WHAT THE DASHBOARDS READ
        </text>
      </g>
      <text
        x="0"
        y="252"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="14"
        letterSpacing="1.4"
        fill="#161616"
        fontWeight="500"
      >
        3 GB IN
      </text>
      <rect x="1255" y="82" width="130" height="26" fill="#ffd100" />
      <text
        x="1265"
        y="100"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="14"
        letterSpacing="1.4"
        fill="#161616"
        fontWeight="500"
      >
        60 MB OUT
      </text>
    </svg>
  );
}

export function FlowMedium({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 700 260"
      width="100%"
      role="img"
      aria-label="Forty-nine lines of raw data converge through a gate into a single line: 3 GB in, 60 MB out."
      className={className}
    >
      <FlowLines kind="tablet" />
      <path
        className="draw-out"
        pathLength="1"
        d="M400 125 L685 125"
        stroke="#161616"
        strokeWidth="7"
        fill="none"
      />
      <path
        className="draw-out"
        pathLength="1"
        d="M400 125 L685 125"
        stroke="#ffd100"
        strokeWidth="3.5"
        fill="none"
      />
      <g className="fade-gate">
        <path
          d="M400 106 L419 125 L400 144 L381 125Z"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.6"
        />
        <circle cx="692" cy="125" r="7" fill="#f4f1ea" stroke="#161616" strokeWidth="1.4" />
        <path d="M692 113V137M680 125H704" stroke="#161616" strokeWidth="1.2" />
      </g>
      <g
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.3"
        fill="#5f5b53"
      >
        <text x="0" y="14">
          EVERY TABLE, EVERY COLUMN, EVERY HOUR
        </text>
        <text x="685" y="170" textAnchor="end">
          ONLY WHAT THE DASHBOARDS READ
        </text>
      </g>
      <text
        x="0"
        y="252"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="14"
        letterSpacing="1.4"
        fill="#161616"
        fontWeight="500"
      >
        3 GB IN
      </text>
      <rect x="555" y="82" width="130" height="26" fill="#ffd100" />
      <text
        x="565"
        y="100"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="14"
        letterSpacing="1.4"
        fill="#161616"
        fontWeight="500"
      >
        60 MB OUT
      </text>
    </svg>
  );
}

export function FlowNarrow({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 342 360"
      width="100%"
      role="img"
      aria-label="Forty-nine lines of raw data converge through a gate into a single line: 3 GB in, 60 MB out."
      className={className}
    >
      <FlowLines kind="phone" />
      <path
        className="draw-out"
        pathLength="1"
        d="M171 180 L171 330"
        stroke="#161616"
        strokeWidth="7"
        fill="none"
      />
      <path
        className="draw-out"
        pathLength="1"
        d="M171 180 L171 330"
        stroke="#ffd100"
        strokeWidth="3.5"
        fill="none"
      />
      <g className="fade-gate">
        <path
          d="M171 162 L189 180 L171 198 L153 180Z"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.6"
        />
        <circle cx="171" cy="340" r="7" fill="#f4f1ea" stroke="#161616" strokeWidth="1.4" />
        <path d="M171 328V352M159 340H183" stroke="#161616" strokeWidth="1.2" />
      </g>
      <text
        x="0"
        y="12"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1"
        fill="#161616"
        fontWeight="500"
      >
        3 GB IN
      </text>
      <rect x="196" y="262" width="104" height="24" fill="#ffd100" />
      <text
        x="204"
        y="279"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1"
        fill="#161616"
        fontWeight="500"
      >
        60 MB OUT
      </text>
      <text
        x="196"
        y="304"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="10"
        letterSpacing=".8"
        fill="#5f5b53"
      >
        ONLY WHAT THE
      </text>
      <text
        x="196"
        y="318"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="10"
        letterSpacing=".8"
        fill="#5f5b53"
      >
        DASHBOARDS READ
      </text>
    </svg>
  );
}

export function StatMoveLessWide({ className }: FigureProps) {
  return (
    <svg viewBox="0 0 300 110" width="100%" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="108" height="108" fill="none" stroke="#161616" strokeWidth="1.2" />
      <rect
        x="128"
        y="94"
        width="15"
        height="15"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.2"
      />
      <text
        x="154"
        y="106"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1"
        fill="#5f5b53"
      >
        TO SCALE
      </text>
    </svg>
  );
}

export function StatMoveLessNarrow({ className }: FigureProps) {
  return (
    <svg viewBox="0 0 300 110" width="100%" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="108" height="108" fill="none" stroke="#161616" strokeWidth="1.2" />
      <rect
        x="128"
        y="94"
        width="15"
        height="15"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.2"
      />
      <text
        x="154"
        y="106"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="13"
        letterSpacing="1"
        fill="#5f5b53"
      >
        TO SCALE
      </text>
    </svg>
  );
}

export function StatSecondsWide({ className }: FigureProps) {
  return (
    <svg viewBox="0 0 300 110" width="100%" aria-hidden="true" className={className}>
      <text
        x="0"
        y="22"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1"
        fill="#5f5b53"
      >
        BEFORE · HOURS
      </text>
      <path d="M0 40H296M0 32V48M296 32V48" stroke="#161616" strokeWidth="1.2" />
      <text
        x="0"
        y="80"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1"
        fill="#5f5b53"
      >
        AFTER · SECONDS
      </text>
      <path d="M0 98H5" stroke="#161616" strokeWidth="6" />
    </svg>
  );
}

export function StatSecondsNarrow({ className }: FigureProps) {
  return (
    <svg viewBox="0 0 300 110" width="100%" aria-hidden="true" className={className}>
      <text
        x="0"
        y="22"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="13"
        letterSpacing="1"
        fill="#5f5b53"
      >
        BEFORE · HOURS
      </text>
      <path d="M0 40H296M0 32V48M296 32V48" stroke="#161616" strokeWidth="1.2" />
      <text
        x="0"
        y="80"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="13"
        letterSpacing="1"
        fill="#5f5b53"
      >
        AFTER · SECONDS
      </text>
      <path d="M0 98H5" stroke="#161616" strokeWidth="6" />
    </svg>
  );
}

export function StatRoundTripWide({ className }: FigureProps) {
  return (
    <svg viewBox="0 0 300 110" width="100%" aria-hidden="true" className={className}>
      <circle cx="16" cy="36" r="6" fill="#161616" />
      <circle cx="280" cy="36" r="6" fill="none" stroke="#161616" strokeWidth="1.2" />
      <path
        d="M26 30 Q148 0 270 30M270 42 Q148 72 26 42"
        fill="none"
        stroke="#161616"
        strokeDasharray="3 4"
      />
      <text
        x="150"
        y="12"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1"
        fill="#5f5b53"
      >
        EVERY CLICK, A ROUND TRIP
      </text>
      <circle cx="16" cy="94" r="6" fill="#161616" />
      <circle cx="16" cy="94" r="13" fill="none" stroke="#161616" strokeWidth="1.2" />
      <text
        x="42"
        y="98"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1"
        fill="#5f5b53"
      >
        NOW · ANSWERED IN THE TAB
      </text>
    </svg>
  );
}

export function StatRoundTripNarrow({ className }: FigureProps) {
  return (
    <svg viewBox="0 0 300 120" width="100%" aria-hidden="true" className={className}>
      <circle cx="16" cy="40" r="6" fill="#161616" />
      <circle cx="280" cy="40" r="6" fill="none" stroke="#161616" strokeWidth="1.2" />
      <path
        d="M26 34 Q148 4 270 34M270 46 Q148 76 26 46"
        fill="none"
        stroke="#161616"
        strokeDasharray="3 4"
      />
      <text
        x="150"
        y="14"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing=".8"
        fill="#5f5b53"
      >
        EVERY CLICK, A ROUND TRIP
      </text>
      <circle cx="16" cy="102" r="6" fill="#161616" />
      <circle cx="16" cy="102" r="13" fill="none" stroke="#161616" strokeWidth="1.2" />
      <text
        x="42"
        y="107"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing=".8"
        fill="#5f5b53"
      >
        NOW · ANSWERED IN THE TAB
      </text>
    </svg>
  );
}

export function WorkMapWide({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 640 430"
      width="100%"
      role="img"
      aria-label="Map of seven projects connected to three shared ideas: move less, build for failure, know what not to build."
      className={className}
    >
      <g fill="none" stroke="#161616" strokeOpacity=".5" strokeWidth="1.1">
        <path d="M96 90 C200 90 220 90 300 90" />
        <path d="M96 90 C200 90 220 210 300 210" />
        <path d="M96 90 C200 90 220 340 300 340" />
        <path d="M96 210 C200 210 220 210 300 210" />
        <path d="M96 340 C200 340 220 90 300 90" />
        <path d="M544 90 C440 90 420 90 340 90" />
        <path d="M544 90 C440 90 420 340 340 340" />
        <path d="M544 210 C440 210 420 210 340 210" />
        <path d="M544 340 C440 340 420 340 340 340" />
        <path d="M544 340 C440 340 420 210 340 210" />
      </g>
      <g
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
        textAnchor="middle"
      >
        <path
          d="M320 70 L340 90 L320 110 L300 90Z"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.6"
        />
        <text x="320" y="56">
          MOVE LESS
        </text>
        <path
          d="M320 190 L340 210 L320 230 L300 210Z"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.6"
        />
        <text x="320" y="176">
          BUILD FOR FAILURE
        </text>
        <path
          d="M320 320 L340 340 L320 360 L300 340Z"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.6"
        />
        <text x="320" y="386">
          KNOW WHAT NOT TO BUILD
        </text>
      </g>
      <g
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
        fontSize="13"
        fill="#161616"
        textAnchor="middle"
      >
        <a href="#d01" className="map-node">
          <circle cx="84" cy="90" r="11" fill="#ffd100" stroke="#161616" strokeWidth="1.6" />
          <text x="84" y="124" fontWeight="600">
            D-01
          </text>
          <text x="84" y="141" fill="#5f5b53">
            On-prem pipeline
          </text>
        </a>
        <a href="#n01" className="map-node">
          <circle cx="84" cy="210" r="11" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text x="84" y="244" fontWeight="600">
            N-01
          </text>
          <text x="84" y="261" fill="#5f5b53">
            Network collapse
          </text>
        </a>
        <Link href="/works#l01" className="map-node">
          <circle cx="84" cy="340" r="11" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text x="84" y="374" fontWeight="600">
            L-01
          </text>
          <text x="84" y="391" fill="#5f5b53">
            Labs
          </text>
        </Link>
        <a href="#d02" className="map-node">
          <circle cx="556" cy="90" r="11" fill="#ffd100" stroke="#161616" strokeWidth="1.6" />
          <text x="556" y="124" fontWeight="600">
            D-02
          </text>
          <text x="556" y="141" fill="#5f5b53">
            Edge analytics
          </text>
        </a>
        <a href="#p01" className="map-node">
          <circle cx="556" cy="210" r="11" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text x="556" y="244" fontWeight="600">
            P-01
          </text>
          <text x="556" y="261" fill="#5f5b53">
            Quant &amp; Track
          </text>
        </a>
        <Link href="/writing" className="map-node">
          <circle cx="556" cy="340" r="11" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text x="556" y="374" fontWeight="600">
            W-01
          </text>
          <text x="556" y="391" fill="#5f5b53">
            Writing
          </text>
        </Link>
      </g>
      <text
        x="0"
        y="424"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1"
        fill="#5f5b53"
      >
        YELLOW · IN PRODUCTION
      </text>
    </svg>
  );
}

export function WorkMapNarrow({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 350 560"
      width="100%"
      role="img"
      aria-label="Map of six projects connected to three shared ideas: move less, build for failure, know what not to build."
      className={className}
    >
      <g fill="none" stroke="#161616" strokeOpacity=".5" strokeWidth="1.1">
        <path d="M58 90 C120 90 130 100 160 100" />
        <path d="M58 90 C120 90 130 280 160 280" />
        <path d="M58 90 C120 90 130 460 160 460" />
        <path d="M58 280 C120 280 130 280 160 280" />
        <path d="M58 470 C120 470 130 100 160 100" />
        <path d="M292 90 C230 90 220 100 190 100" />
        <path d="M292 90 C230 90 220 460 190 460" />
        <path d="M292 280 C230 280 220 280 190 280" />
        <path d="M292 470 C230 470 220 460 190 460" />
        <path d="M292 470 C230 470 220 280 190 280" />
      </g>
      <g
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1"
        fill="#161616"
        textAnchor="middle"
      >
        <path
          d="M175 82 L193 100 L175 118 L157 100Z"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.6"
        />
        <text x="175" y="66">
          MOVE LESS
        </text>
        <path
          d="M175 262 L193 280 L175 298 L157 280Z"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.6"
        />
        <text x="175" y="232">
          BUILD FOR
        </text>
        <text x="175" y="246">
          FAILURE
        </text>
        <path
          d="M175 442 L193 460 L175 478 L157 460Z"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.6"
        />
        <text x="175" y="500">
          KNOW WHAT
        </text>
        <text x="175" y="514">
          NOT TO BUILD
        </text>
      </g>
      <g
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
        fontSize="13"
        fill="#161616"
        textAnchor="middle"
      >
        <a href="#d01">
          <circle cx="46" cy="90" r="12" fill="#ffd100" stroke="#161616" strokeWidth="1.6" />
          <text x="46" y="124" fontWeight="600">
            D-01
          </text>
          <text x="46" y="140" fontSize="11" fill="#5f5b53">
            Pipeline
          </text>
        </a>
        <a href="#n01">
          <circle cx="46" cy="280" r="12" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text x="46" y="314" fontWeight="600">
            N-01
          </text>
          <text x="46" y="330" fontSize="11" fill="#5f5b53">
            Networks
          </text>
        </a>
        <Link href="/works#l01">
          <circle cx="46" cy="470" r="12" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text x="46" y="504" fontWeight="600">
            L-01
          </text>
          <text x="46" y="520" fontSize="11" fill="#5f5b53">
            Labs
          </text>
        </Link>
        <a href="#d02">
          <circle cx="304" cy="90" r="12" fill="#ffd100" stroke="#161616" strokeWidth="1.6" />
          <text x="304" y="124" fontWeight="600">
            D-02
          </text>
          <text x="304" y="140" fontSize="11" fill="#5f5b53">
            Edge
          </text>
        </a>
        <a href="#p01">
          <circle cx="304" cy="280" r="12" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text x="304" y="314" fontWeight="600">
            P-01
          </text>
          <text x="304" y="330" fontSize="11" fill="#5f5b53">
            Products
          </text>
        </a>
        <Link href="/writing">
          <circle cx="304" cy="470" r="12" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text x="304" y="504" fontWeight="600">
            W-01
          </text>
          <text x="304" y="520" fontSize="11" fill="#5f5b53">
            Writing
          </text>
        </Link>
      </g>
      <text
        x="0"
        y="554"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="10"
        letterSpacing="1"
        fill="#5f5b53"
      >
        YELLOW · IN PRODUCTION
      </text>
    </svg>
  );
}

export function LedgerWide({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 760 250"
      width="100%"
      role="img"
      aria-label="Download writes files and a ledger; a crash between steps is recovered by checking the ledger, then the transform runs."
      className={className}
    >
      <g
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        <rect
          x="10"
          y="40"
          width="190"
          height="64"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.5"
        />
        <text x="105" y="77" textAnchor="middle">
          DOWNLOAD
        </text>
        <rect
          x="560"
          y="40"
          width="190"
          height="64"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.5"
        />
        <text x="655" y="77" textAnchor="middle">
          TRANSFORM
        </text>
        <path
          d="M380 50 L402 72 L380 94 L358 72Z"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.5"
        />
        <text x="380" y="30" textAnchor="middle">
          LEDGER
        </text>
        <path d="M200 72H358M402 72H560" stroke="#161616" strokeWidth="1.5" fill="none" />
        <path d="M552 66L560 72L552 78" stroke="#161616" fill="none" strokeWidth="1.5" />
        <g className="keystone-gone">
          <path d="M271 62L287 82M287 62L271 82" stroke="#c8102e" strokeWidth="2.2" />
          <text x="279" y="128" textAnchor="middle" fill="#c8102e">
            CRASH HERE
          </text>
        </g>
        <path
          d="M279 140 C279 200 380 200 380 100"
          fill="none"
          stroke="#161616"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <text x="400" y="190" fill="#5f5b53">
          HASHES MATCH THE LEDGER: ADOPT,
        </text>
        <text x="400" y="208" fill="#5f5b53">
          QUEUE THE TRANSFORM, NEVER RE-DOWNLOAD
        </text>
      </g>
    </svg>
  );
}

export function LedgerNarrow({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 340 420"
      width="100%"
      role="img"
      aria-label="Download writes files and a ledger; a crash between steps is recovered by checking the ledger, then the transform runs."
      className={className}
    >
      <g
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1"
        fill="#161616"
      >
        <rect
          x="60"
          y="10"
          width="160"
          height="56"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.5"
        />
        <text x="140" y="43" textAnchor="middle">
          DOWNLOAD
        </text>
        <path
          d="M140 168 L162 190 L140 212 L118 190Z"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.5"
        />
        <text x="172" y="194">
          LEDGER
        </text>
        <rect
          x="60"
          y="314"
          width="160"
          height="56"
          fill="#f4f1ea"
          stroke="#161616"
          strokeWidth="1.5"
        />
        <text x="140" y="347" textAnchor="middle">
          TRANSFORM
        </text>
        <path d="M140 66V168M140 212V314" stroke="#161616" strokeWidth="1.5" fill="none" />
        <path d="M134 306L140 314L146 306" stroke="#161616" fill="none" strokeWidth="1.5" />
        <g className="keystone-gone">
          <path d="M131 108L149 126M149 108L131 126" stroke="#c8102e" strokeWidth="2.2" />
          <text x="160" y="122" fill="#c8102e">
            CRASH HERE
          </text>
        </g>
        <path
          d="M126 117 C40 117 40 190 118 190"
          fill="none"
          stroke="#161616"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <text x="0" y="398" fill="#5f5b53" fontSize="11">
          HASHES MATCH: ADOPT THE FILES,
        </text>
        <text x="0" y="414" fill="#5f5b53" fontSize="11">
          NEVER RE-DOWNLOAD
        </text>
      </g>
    </svg>
  );
}

export function NetworkWide({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 560 360"
      width="100%"
      role="img"
      aria-label="A network of eleven nodes; a central keystone node fades out and its links fade with it, then return."
      className={className}
    >
      <g stroke="#f4f1ea" strokeOpacity=".4" strokeWidth="1">
        <path d="M60 60L200 40M200 40L340 70M340 70L480 50M60 60L40 170M60 60L170 160M200 40L170 160M340 70L440 160M480 50L440 160M40 170L170 160M440 160L360 290M40 170L80 290M170 160L80 290M170 160L220 300M80 290L220 300M220 300L360 290M360 290L500 280M440 160L500 280" />
      </g>
      <g className="keystone-gone">
        <g stroke="#ff5a5f" strokeWidth="1.4" fill="none">
          <path d="M200 40L300 180M340 70L300 180M170 160L300 180M300 180L440 160M300 180L220 300M300 180L360 290" />
        </g>
        <circle cx="300" cy="180" r="11" fill="#161616" stroke="#ff5a5f" strokeWidth="2" />
      </g>
      <g fill="#161616" stroke="#f4f1ea" strokeWidth="1.5">
        <circle cx="60" cy="60" r="7" />
        <circle cx="200" cy="40" r="7" />
        <circle cx="340" cy="70" r="7" />
        <circle cx="480" cy="50" r="7" />
        <circle cx="40" cy="170" r="7" />
        <circle cx="170" cy="160" r="7" />
        <circle cx="440" cy="160" r="7" />
        <circle cx="80" cy="290" r="7" />
        <circle cx="220" cy="300" r="7" />
        <circle cx="360" cy="290" r="7" />
        <circle cx="500" cy="280" r="7" />
      </g>
      <text
        x="324"
        y="214"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.3"
        fill="#f4f1ea"
      >
        A KEYSTONE GOES MISSING
      </text>
    </svg>
  );
}

export function NetworkNarrow({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 560 360"
      width="100%"
      role="img"
      aria-label="A network of eleven nodes; a central keystone node fades out and its links fade with it, then return."
      className={className}
    >
      <g stroke="#f4f1ea" strokeOpacity=".4" strokeWidth="1.5">
        <path d="M60 60L200 40M200 40L340 70M340 70L480 50M60 60L40 170M60 60L170 160M200 40L170 160M340 70L440 160M480 50L440 160M40 170L170 160M440 160L360 290M40 170L80 290M170 160L80 290M170 160L220 300M80 290L220 300M220 300L360 290M360 290L500 280M440 160L500 280" />
      </g>
      <g className="keystone-gone">
        <g stroke="#ff5a5f" strokeWidth="2" fill="none">
          <path d="M200 40L300 180M340 70L300 180M170 160L300 180M300 180L440 160M300 180L220 300M300 180L360 290" />
        </g>
        <circle cx="300" cy="180" r="13" fill="#161616" stroke="#ff5a5f" strokeWidth="2.4" />
      </g>
      <g fill="#161616" stroke="#f4f1ea" strokeWidth="2">
        <circle cx="60" cy="60" r="9" />
        <circle cx="200" cy="40" r="9" />
        <circle cx="340" cy="70" r="9" />
        <circle cx="480" cy="50" r="9" />
        <circle cx="40" cy="170" r="9" />
        <circle cx="170" cy="160" r="9" />
        <circle cx="440" cy="160" r="9" />
        <circle cx="80" cy="290" r="9" />
        <circle cx="220" cy="300" r="9" />
        <circle cx="360" cy="290" r="9" />
        <circle cx="500" cy="280" r="9" />
      </g>
      <text
        x="322"
        y="220"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="18"
        letterSpacing="1.3"
        fill="#f4f1ea"
      >
        KEYSTONE GONE
      </text>
    </svg>
  );
}
