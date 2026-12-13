/**
 * Figures for the Work page. Drawn once per layout (wide = tablet and desktop,
 * narrow = phone) and swapped with CSS, because the phone versions are redrawn
 * rather than scaled down.
 */

type FigureProps = { className?: string };

export function TimelineWide({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 1400 84"
      width="100%"
      role="img"
      aria-label="Ten sheets along one line. Yellow nodes are in production, plain nodes are pilot, delivered or complete, and the dashed red node is a demo."
      className={className}
    >
      <path
        className="draw-out-fast"
        pathLength="1"
        d="M70 30 L1330 30"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <g className="fade-gate-fast">
        <a href="#d01" className="map-node">
          <circle cx="70" cy="30" r="10" fill="#ffd100" stroke="#161616" strokeWidth="1.6" />
          <text
            x="70"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            D-01
          </text>
        </a>
        <a href="#d02" className="map-node">
          <circle cx="210" cy="30" r="10" fill="#ffd100" stroke="#161616" strokeWidth="1.6" />
          <text
            x="210"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            D-02
          </text>
        </a>
        <a href="#p01" className="map-node">
          <circle cx="350" cy="30" r="10" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text
            x="350"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            P-01
          </text>
        </a>
        <a href="#a01" className="map-node">
          <circle cx="490" cy="30" r="10" fill="#ffd100" stroke="#161616" strokeWidth="1.6" />
          <text
            x="490"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            A-01
          </text>
        </a>
        <a href="#a02" className="map-node">
          <circle
            cx="630"
            cy="30"
            r="10"
            fill="#f4f1ea"
            stroke="#c8102e"
            strokeWidth="1.6"
            strokeDasharray="3 3"
          />
          <text
            x="630"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            A-02
          </text>
        </a>
        <a href="#d03" className="map-node">
          <circle cx="770" cy="30" r="10" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text
            x="770"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            D-03
          </text>
        </a>
        <a href="#p02" className="map-node">
          <circle cx="910" cy="30" r="10" fill="#ffd100" stroke="#161616" strokeWidth="1.6" />
          <text
            x="910"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            P-02
          </text>
        </a>
        <a href="#c01" className="map-node">
          <circle cx="1050" cy="30" r="10" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text
            x="1050"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            C-01
          </text>
        </a>
        <a href="#n01" className="map-node">
          <circle cx="1190" cy="30" r="10" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text
            x="1190"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            N-01
          </text>
        </a>
        <a href="#l01" className="map-node">
          <circle cx="1330" cy="30" r="10" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text
            x="1330"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            L-01
          </text>
        </a>
      </g>
    </svg>
  );
}

export function TimelineMedium({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 760 84"
      width="100%"
      role="img"
      aria-label="Ten sheets along one line. Yellow nodes are in production, plain nodes are pilot, delivered or complete, and the dashed red node is a demo."
      className={className}
    >
      <path
        className="draw-out-fast"
        pathLength="1"
        d="M38 30 L722 30"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <g className="fade-gate-fast">
        <a href="#d01" className="map-node">
          <circle cx="38" cy="30" r="10" fill="#ffd100" stroke="#161616" strokeWidth="1.6" />
          <text
            x="38"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            D-01
          </text>
        </a>
        <a href="#d02" className="map-node">
          <circle cx="114" cy="30" r="10" fill="#ffd100" stroke="#161616" strokeWidth="1.6" />
          <text
            x="114"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            D-02
          </text>
        </a>
        <a href="#p01" className="map-node">
          <circle cx="190" cy="30" r="10" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text
            x="190"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            P-01
          </text>
        </a>
        <a href="#a01" className="map-node">
          <circle cx="266" cy="30" r="10" fill="#ffd100" stroke="#161616" strokeWidth="1.6" />
          <text
            x="266"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            A-01
          </text>
        </a>
        <a href="#a02" className="map-node">
          <circle
            cx="342"
            cy="30"
            r="10"
            fill="#f4f1ea"
            stroke="#c8102e"
            strokeWidth="1.6"
            strokeDasharray="3 3"
          />
          <text
            x="342"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            A-02
          </text>
        </a>
        <a href="#d03" className="map-node">
          <circle cx="418" cy="30" r="10" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text
            x="418"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            D-03
          </text>
        </a>
        <a href="#p02" className="map-node">
          <circle cx="494" cy="30" r="10" fill="#ffd100" stroke="#161616" strokeWidth="1.6" />
          <text
            x="494"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            P-02
          </text>
        </a>
        <a href="#c01" className="map-node">
          <circle cx="570" cy="30" r="10" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text
            x="570"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            C-01
          </text>
        </a>
        <a href="#n01" className="map-node">
          <circle cx="646" cy="30" r="10" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text
            x="646"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            N-01
          </text>
        </a>
        <a href="#l01" className="map-node">
          <circle cx="722" cy="30" r="10" fill="#f4f1ea" stroke="#161616" strokeWidth="1.6" />
          <text
            x="722"
            y="66"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-plex-mono), monospace" }}
            fontSize="12"
            letterSpacing="1.2"
            fill="#161616"
          >
            L-01
          </text>
        </a>
      </g>
    </svg>
  );
}

export function Case1Wide({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 760 240"
      width="100%"
      role="img"
      aria-label="A host installed once with administrator rights. Three engine versions sit beside each other; the active marker moves from 1.5 to 1.6 and can roll back, with no administrator rights."
      className={className}
    >
      <rect
        x="10"
        y="14"
        width="740"
        height="44"
        fill="#161616"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="26"
        y="41"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#f4f1ea"
      >
        HOST · INSTALLED ONCE, WITH ADMIN RIGHTS
      </text>
      <path
        d="M120 58V110M380 58V110M640 58V110"
        stroke="#161616"
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
      <rect
        x="10"
        y="110"
        width="220"
        height="64"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="120"
        y="138"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        ENGINE 1.4
      </text>
      <text
        x="120"
        y="158"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        KEPT FOR ROLLBACK
      </text>
      <rect
        x="270"
        y="110"
        width="220"
        height="64"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="380"
        y="138"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        ENGINE 1.5
      </text>
      <text
        x="380"
        y="158"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        RUNNING
      </text>
      <rect
        x="530"
        y="110"
        width="220"
        height="64"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <text
        x="640"
        y="138"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        ENGINE 1.6
      </text>
      <text
        x="640"
        y="158"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        STAGED
      </text>
      <g className="sweep-x">
        <rect
          x="270"
          y="90"
          width="220"
          height="14"
          fill="#ffd100"
          stroke="#161616"
          strokeWidth="1.5"
        />
        <text
          x="380"
          y="101"
          textAnchor="middle"
          style={{ fontFamily: "var(--font-plex-mono), monospace" }}
          fontSize="10"
          letterSpacing="1.2"
          fill="#161616"
        >
          ACTIVE
        </text>
      </g>
      <text
        x="10"
        y="214"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        UPGRADE AND ROLL BACK: NO ADMIN RIGHTS NEEDED
      </text>
    </svg>
  );
}

export function Case1Narrow({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 350 300"
      width="100%"
      role="img"
      aria-label="A host installed once with administrator rights. Three engine versions sit beside each other; the active marker moves from 1.5 to 1.6 and can roll back."
      className={className}
    >
      <rect x="0" y="8" width="350" height="40" fill="#161616" stroke="#161616" strokeWidth="1.5" />
      <text
        x="14"
        y="33"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#f4f1ea"
      >
        HOST · INSTALLED ONCE
      </text>
      <rect
        x="18"
        y="80"
        width="332"
        height="48"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="34"
        y="102"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        ENGINE 1.4
      </text>
      <text
        x="34"
        y="118"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        KEPT FOR ROLLBACK
      </text>
      <rect
        x="18"
        y="140"
        width="332"
        height="48"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="34"
        y="162"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        ENGINE 1.5
      </text>
      <text
        x="34"
        y="178"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        RUNNING
      </text>
      <rect
        x="18"
        y="200"
        width="332"
        height="48"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <text
        x="34"
        y="222"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        ENGINE 1.6
      </text>
      <text
        x="34"
        y="238"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        STAGED
      </text>
      <path d="M6 48V224" stroke="#161616" strokeWidth="1.2" strokeDasharray="3 4" />
      <g className="sweep-y">
        <rect
          x="0"
          y="140"
          width="12"
          height="48"
          fill="#ffd100"
          stroke="#161616"
          strokeWidth="1.5"
        />
      </g>
      <text
        x="0"
        y="278"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        UPGRADE AND ROLL BACK: NO ADMIN RIGHTS
      </text>
    </svg>
  );
}

export function Case2Wide({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 760 250"
      width="100%"
      role="img"
      aria-label="The server sends the dataset once. Inside the browser tab it is kept in local storage, queried by DuckDB in WebAssembly and drawn as charts; every filter loops inside the tab."
      className={className}
    >
      <rect
        x="10"
        y="90"
        width="130"
        height="60"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="75"
        y="125"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        SERVER
      </text>
      <path
        className="draw-out-fast"
        pathLength="1"
        d="M140 120 L222 120"
        stroke="#161616"
        strokeWidth="1.5"
        strokeDasharray="1"
        fill="none"
      />
      <path d="M214 114 L222 120 L214 126" stroke="#161616" strokeWidth="1.5" fill="none" />
      <text
        x="163"
        y="106"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ONCE
      </text>
      <rect
        x="186"
        y="10"
        width="566"
        height="230"
        fill="none"
        stroke="#161616"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />
      <text
        x="200"
        y="30"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        BROWSER TAB
      </text>
      <rect
        x="222"
        y="90"
        width="140"
        height="60"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="292"
        y="125"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        LOCAL STORE
      </text>
      <rect
        x="412"
        y="90"
        width="140"
        height="60"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="482"
        y="125"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        DUCKDB-WASM
      </text>
      <rect
        x="602"
        y="90"
        width="130"
        height="60"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="667"
        y="125"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        CHARTS
      </text>
      <path d="M362 120 L404 120" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M396 114 L404 120 L396 126" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M552 120 L594 120" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M586 114 L594 120 L586 126" stroke="#161616" strokeWidth="1.5" fill="none" />
      <g className="keystone-gone">
        <path
          d="M667 150 C667 215 482 215 482 156"
          fill="none"
          stroke="#161616"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <path d="M476 164 L482 156 L488 164" stroke="#161616" strokeWidth="1.5" fill="none" />
      </g>
      <text
        x="574"
        y="232"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        EVERY FILTER STAYS HERE
      </text>
    </svg>
  );
}

export function Case2Narrow({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 350 400"
      width="100%"
      role="img"
      aria-label="The server sends the dataset once. Inside the browser tab it is kept in local storage, queried by DuckDB in WebAssembly and drawn as charts; every filter loops inside the tab."
      className={className}
    >
      <rect
        x="95"
        y="6"
        width="160"
        height="44"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="175"
        y="33"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        SERVER
      </text>
      <path d="M175 50 V104" stroke="#161616" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
      <path d="M169 96 L175 104 L181 96" stroke="#161616" strokeWidth="1.5" fill="none" />
      <text
        x="190"
        y="84"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ONCE
      </text>
      <rect
        x="6"
        y="104"
        width="338"
        height="286"
        fill="none"
        stroke="#161616"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />
      <text
        x="18"
        y="124"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        BROWSER TAB
      </text>
      <rect
        x="40"
        y="140"
        width="220"
        height="48"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="150"
        y="169"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        LOCAL STORE
      </text>
      <rect
        x="40"
        y="214"
        width="220"
        height="48"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="150"
        y="243"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        DUCKDB-WASM
      </text>
      <rect
        x="40"
        y="288"
        width="220"
        height="48"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="150"
        y="317"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        CHARTS
      </text>
      <path d="M150 188V206M150 262V280" stroke="#161616" strokeWidth="1.5" />
      <path d="M144 198 L150 206 L156 198" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M144 272 L150 280 L156 272" stroke="#161616" strokeWidth="1.5" fill="none" />
      <g className="keystone-gone">
        <path
          d="M260 312 C320 312 320 238 266 238"
          fill="none"
          stroke="#161616"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
      </g>
      <text
        x="40"
        y="366"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        EVERY FILTER STAYS HERE
      </text>
    </svg>
  );
}

export function Case3Wide({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 760 270"
      width="100%"
      role="img"
      aria-label="Four rows across three versions of a bill of quantities. Rows are matched by a stored hash; one row is edited in version 2 and one is removed in version 3."
      className={className}
    >
      <text
        x="30"
        y="30"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        VERSION 1
      </text>
      <text
        x="260"
        y="30"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        VERSION 2
      </text>
      <text
        x="490"
        y="30"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        VERSION 3
      </text>
      <rect
        x="30"
        y="58"
        width="120"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="42"
        y="77"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 1
      </text>
      <rect
        x="260"
        y="58"
        width="120"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="272"
        y="77"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 1
      </text>
      <rect
        x="490"
        y="58"
        width="120"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="502"
        y="77"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 1
      </text>
      <path
        className="draw-line delay-1"
        pathLength="1"
        d="M150 72 L260 72"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        className="draw-line delay-1"
        pathLength="1"
        d="M380 72 L490 72"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <rect
        x="30"
        y="98"
        width="120"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="42"
        y="117"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 2
      </text>
      <rect
        x="260"
        y="98"
        width="120"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="272"
        y="117"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 2
      </text>
      <rect
        x="490"
        y="98"
        width="120"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="502"
        y="117"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 2
      </text>
      <path
        className="draw-line delay-2"
        pathLength="1"
        d="M150 112 L260 112"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        className="draw-line delay-2"
        pathLength="1"
        d="M380 112 L490 112"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <rect
        x="30"
        y="138"
        width="120"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="42"
        y="157"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 3
      </text>
      <rect
        x="260"
        y="138"
        width="120"
        height="28"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="272"
        y="157"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 3
      </text>
      <rect
        x="490"
        y="138"
        width="120"
        height="28"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="502"
        y="157"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 3
      </text>
      <path
        className="draw-line delay-3"
        pathLength="1"
        d="M150 152 L260 152"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        className="draw-line delay-3"
        pathLength="1"
        d="M380 152 L490 152"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <rect
        x="30"
        y="178"
        width="120"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="42"
        y="197"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 4
      </text>
      <rect
        x="260"
        y="178"
        width="120"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="272"
        y="197"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 4
      </text>
      <rect
        x="490"
        y="178"
        width="120"
        height="28"
        fill="none"
        stroke="#c8102e"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <path
        className="draw-line delay-4"
        pathLength="1"
        d="M150 192 L260 192"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        className="draw-line delay-4"
        pathLength="1"
        d="M380 192 L490 192"
        stroke="#c8102e"
        strokeWidth="1.2"
        strokeDasharray="1"
        fill="none"
      />
      <text
        x="750"
        y="72"
        textAnchor="end"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        SAME ROW,
      </text>
      <text
        x="750"
        y="88"
        textAnchor="end"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        SAME HASH
      </text>
      <text
        x="750"
        y="152"
        textAnchor="end"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        EDITED, STILL
      </text>
      <text
        x="750"
        y="168"
        textAnchor="end"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        THE SAME ROW
      </text>
      <text
        x="750"
        y="198"
        textAnchor="end"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#c8102e"
      >
        REMOVED
      </text>
      <text
        x="30"
        y="250"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        EVERY IMPORT IS A NEW VERSION. NOTHING IS OVERWRITTEN.
      </text>
    </svg>
  );
}

export function Case3Narrow({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 350 290"
      width="100%"
      role="img"
      aria-label="Four rows across three versions of a bill of quantities. Rows are matched by a stored hash; one row is edited in version 2 and one is removed in version 3."
      className={className}
    >
      <text
        x="4"
        y="28"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        V1
      </text>
      <text
        x="124"
        y="28"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        V2
      </text>
      <text
        x="244"
        y="28"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        V3
      </text>
      <rect
        x="4"
        y="50"
        width="102"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="14"
        y="69"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 1
      </text>
      <rect
        x="124"
        y="50"
        width="102"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="134"
        y="69"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 1
      </text>
      <rect
        x="244"
        y="50"
        width="102"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="254"
        y="69"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 1
      </text>
      <path
        className="draw-line delay-1"
        pathLength="1"
        d="M106 64 L124 64"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        className="draw-line delay-1"
        pathLength="1"
        d="M226 64 L244 64"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <rect
        x="4"
        y="90"
        width="102"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="14"
        y="109"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 2
      </text>
      <rect
        x="124"
        y="90"
        width="102"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="134"
        y="109"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 2
      </text>
      <rect
        x="244"
        y="90"
        width="102"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="254"
        y="109"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 2
      </text>
      <path
        className="draw-line delay-2"
        pathLength="1"
        d="M106 104 L124 104"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        className="draw-line delay-2"
        pathLength="1"
        d="M226 104 L244 104"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <rect
        x="4"
        y="130"
        width="102"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="14"
        y="149"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 3
      </text>
      <rect
        x="124"
        y="130"
        width="102"
        height="28"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="134"
        y="149"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 3
      </text>
      <rect
        x="244"
        y="130"
        width="102"
        height="28"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="254"
        y="149"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 3
      </text>
      <path
        className="draw-line delay-3"
        pathLength="1"
        d="M106 144 L124 144"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        className="draw-line delay-3"
        pathLength="1"
        d="M226 144 L244 144"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <rect
        x="4"
        y="170"
        width="102"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="14"
        y="189"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 4
      </text>
      <rect
        x="124"
        y="170"
        width="102"
        height="28"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="134"
        y="189"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        ROW 4
      </text>
      <rect
        x="244"
        y="170"
        width="102"
        height="28"
        fill="none"
        stroke="#c8102e"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <path
        className="draw-line delay-4"
        pathLength="1"
        d="M106 184 L124 184"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        className="draw-line delay-4"
        pathLength="1"
        d="M226 184 L244 184"
        stroke="#c8102e"
        strokeWidth="1.5"
        fill="none"
      />
      <text
        x="4"
        y="232"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        LINKED BY A STORED HASH
      </text>
      <rect
        x="4"
        y="244"
        width="12"
        height="12"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.2"
      />
      <text
        x="24"
        y="254"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        EDITED, SAME ROW
      </text>
      <rect
        x="4"
        y="264"
        width="12"
        height="12"
        fill="none"
        stroke="#c8102e"
        strokeWidth="1.2"
        strokeDasharray="3 2"
      />
      <text
        x="24"
        y="274"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#c8102e"
      >
        REMOVED
      </text>
    </svg>
  );
}

export function Ai1Wide({ className }: FigureProps) {
  return (
    <svg
      viewBox="-2 0 564 200"
      width="100%"
      role="img"
      aria-label="An agent reads the authoring guide, its spec is validated against real schemas, the draft is previewed on sample data, and only a person approving stores it."
      className={className}
    >
      <rect
        x="0"
        y="30"
        width="120"
        height="64"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="60"
        y="58"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        1 · READ
      </text>
      <text
        x="60"
        y="76"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        THE GUIDE
      </text>
      <rect
        x="150"
        y="30"
        width="120"
        height="64"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="210"
        y="58"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        2 · VALIDATE
      </text>
      <text
        x="210"
        y="76"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        THE SPEC
      </text>
      <rect
        x="300"
        y="30"
        width="120"
        height="64"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="360"
        y="58"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        3 · PREVIEW
      </text>
      <text
        x="360"
        y="76"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        ON SAMPLES
      </text>
      <path d="M120 62 L150 62" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M142 56 L150 62 L142 68" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M270 62 L300 62" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M292 56 L300 62 L292 68" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M420 62 L448 62" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M440 56 L448 62 L440 68" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path
        d="M480 30 L512 62 L480 94 L448 62Z"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.6"
      />
      <text
        x="480"
        y="66"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        4
      </text>
      <text
        x="480"
        y="126"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        A PERSON
      </text>
      <text
        x="480"
        y="142"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        APPROVES
      </text>
      <text
        x="210"
        y="118"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        REAL SCHEMAS
      </text>
      <text
        x="360"
        y="118"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        SAMPLE DATA
      </text>
      <text
        x="0"
        y="186"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        NOTHING IS STORED BEFORE THE DIAMOND
      </text>
    </svg>
  );
}

export function Ai1Narrow({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 350 330"
      width="100%"
      role="img"
      aria-label="An agent reads the authoring guide, its spec is validated against real schemas, the draft is previewed on sample data, and only a person approving stores it."
      className={className}
    >
      <rect x="0" y="6" width="260" height="44" fill="#f4f1ea" stroke="#161616" strokeWidth="1.5" />
      <text
        x="14"
        y="34"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        1 · READ THE GUIDE
      </text>
      <path d="M130 50 L130 74" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M124 66 L130 74 L136 66" stroke="#161616" strokeWidth="1.5" fill="none" />
      <rect
        x="0"
        y="74"
        width="260"
        height="44"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="14"
        y="102"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        2 · VALIDATE SPEC
      </text>
      <path d="M130 118 L130 142" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M124 134 L130 142 L136 134" stroke="#161616" strokeWidth="1.5" fill="none" />
      <rect
        x="0"
        y="142"
        width="260"
        height="44"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="14"
        y="170"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        3 · PREVIEW ON SAMPLES
      </text>
      <path d="M130 186 L130 210" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M124 202 L130 210 L136 202" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path
        d="M130 214 L164 248 L130 282 L96 248Z"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.6"
      />
      <text
        x="130"
        y="252"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        4
      </text>
      <text
        x="184"
        y="252"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        A PERSON APPROVES
      </text>
      <text
        x="0"
        y="316"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        NOTHING IS STORED BEFORE THE DIAMOND
      </text>
    </svg>
  );
}

export function Ai2Wide({ className }: FigureProps) {
  return (
    <svg
      viewBox="-2 0 564 190"
      width="100%"
      role="img"
      aria-label="A client's own AI account calls tools that the Quant page registers, working the same screen the user has open."
      className={className}
    >
      <rect
        x="0"
        y="50"
        width="140"
        height="64"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="70"
        y="78"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        CLIENT'S OWN
      </text>
      <text
        x="70"
        y="96"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        AI ACCOUNT
      </text>
      <path d="M140 82 L186 82" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M178 76 L186 82 L178 88" stroke="#161616" strokeWidth="1.5" fill="none" />
      <rect
        x="186"
        y="8"
        width="374"
        height="150"
        fill="none"
        stroke="#161616"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />
      <text
        x="198"
        y="28"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        THE QUANT PAGE, ALREADY OPEN
      </text>
      <rect
        x="204"
        y="50"
        width="150"
        height="64"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="279"
        y="78"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        TOOLS THE PAGE
      </text>
      <text
        x="279"
        y="96"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        REGISTERS ITSELF
      </text>
      <path d="M354 82 L388 82" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M380 76 L388 82 L380 88" stroke="#161616" strokeWidth="1.5" fill="none" />
      <rect
        x="388"
        y="50"
        width="150"
        height="64"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="463"
        y="78"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        THE USER'S
      </text>
      <text
        x="463"
        y="96"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        OWN SCREEN
      </text>
      <text
        x="0"
        y="182"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        SAME SESSION, SAME SCREEN, THEIR OWN AI
      </text>
    </svg>
  );
}

export function Ai2Narrow({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 350 330"
      width="100%"
      role="img"
      aria-label="A client's own AI account calls tools that the Quant page registers, working the same screen the user has open."
      className={className}
    >
      <rect x="0" y="6" width="240" height="52" fill="#f4f1ea" stroke="#161616" strokeWidth="1.5" />
      <text
        x="14"
        y="28"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        CLIENT'S OWN
      </text>
      <text
        x="14"
        y="46"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        AI ACCOUNT
      </text>
      <path d="M120 58 L120 96" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M114 88 L120 96 L126 88" stroke="#161616" strokeWidth="1.5" fill="none" />
      <rect
        x="0"
        y="96"
        width="350"
        height="190"
        fill="none"
        stroke="#161616"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />
      <text
        x="12"
        y="116"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        THE QUANT PAGE, ALREADY OPEN
      </text>
      <rect
        x="24"
        y="132"
        width="250"
        height="48"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="38"
        y="153"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        TOOLS THE PAGE
      </text>
      <text
        x="38"
        y="170"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        REGISTERS ITSELF
      </text>
      <path d="M150 180 L150 212" stroke="#161616" strokeWidth="1.5" fill="none" />
      <path d="M144 204 L150 212 L156 204" stroke="#161616" strokeWidth="1.5" fill="none" />
      <rect
        x="24"
        y="212"
        width="250"
        height="48"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="38"
        y="233"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        THE USER'S
      </text>
      <text
        x="38"
        y="250"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        OWN SCREEN
      </text>
      <text
        x="0"
        y="314"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#5f5b53"
      >
        SAME SESSION, THEIR OWN AI
      </text>
    </svg>
  );
}

export function Ai3Wide({ className }: FigureProps) {
  return (
    <svg
      viewBox="-2 0 564 200"
      width="100%"
      role="img"
      aria-label="Web app, iframe and desktop add-in sign-ins converge on one identity."
      className={className}
    >
      <rect
        x="10"
        y="14"
        width="190"
        height="44"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="105"
        y="41"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        WEB APP
      </text>
      <rect
        x="10"
        y="78"
        width="190"
        height="44"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="105"
        y="105"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        EMBEDDED IFRAME
      </text>
      <rect
        x="10"
        y="142"
        width="190"
        height="44"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="105"
        y="169"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        DESKTOP ADD-IN
      </text>
      <g fill="none" stroke="#161616" strokeWidth="1.5">
        <path className="draw-line delay-1" pathLength="1" d="M200 36 C300 36 320 100 380 100" />
        <path className="draw-line delay-2" pathLength="1" d="M200 100 L380 100" />
        <path className="draw-line delay-3" pathLength="1" d="M200 164 C300 164 320 100 380 100" />
      </g>
      <path
        d="M380 80 L400 100 L380 120 L360 100Z"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.6"
      />
      <path
        className="draw-out-fast"
        pathLength="1"
        d="M400 100 L430 100"
        stroke="#161616"
        strokeWidth="1.5"
        fill="none"
      />
      <rect
        x="430"
        y="80"
        width="120"
        height="40"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="490"
        y="105"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="11"
        letterSpacing="1.2"
        fill="#161616"
      >
        ONE IDENTITY
      </text>
    </svg>
  );
}

export function Ai3Narrow({ className }: FigureProps) {
  return (
    <svg
      viewBox="0 0 350 250"
      width="100%"
      role="img"
      aria-label="Web app, iframe and desktop add-in sign-ins converge on one identity."
      className={className}
    >
      <rect x="0" y="6" width="170" height="40" fill="#f4f1ea" stroke="#161616" strokeWidth="1.5" />
      <text
        x="12"
        y="31"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        WEB APP
      </text>
      <rect
        x="0"
        y="62"
        width="170"
        height="40"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="12"
        y="87"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        EMBEDDED IFRAME
      </text>
      <rect
        x="0"
        y="118"
        width="170"
        height="40"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="12"
        y="143"
        textAnchor="start"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        DESKTOP ADD-IN
      </text>
      <g fill="none" stroke="#161616" strokeWidth="1.5">
        <path className="draw-line delay-1" pathLength="1" d="M170 26 C220 26 220 82 252 82" />
        <path className="draw-line delay-2" pathLength="1" d="M170 82 L252 82" />
        <path className="draw-line delay-3" pathLength="1" d="M170 138 C220 138 220 82 252 82" />
      </g>
      <path
        d="M262 62 L282 82 L262 102 L242 82Z"
        fill="#f4f1ea"
        stroke="#161616"
        strokeWidth="1.6"
      />
      <path d="M262 102 V176" stroke="#161616" strokeWidth="1.5" />
      <rect
        x="190"
        y="176"
        width="150"
        height="40"
        fill="#ffd100"
        stroke="#161616"
        strokeWidth="1.5"
      />
      <text
        x="265"
        y="201"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-plex-mono), monospace" }}
        fontSize="12"
        letterSpacing="1.2"
        fill="#161616"
      >
        ONE IDENTITY
      </text>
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
        <g stroke="#ff5a5f" strokeWidth="1.4" fill="none">
          <path d="M200 40L300 180M340 70L300 180M170 160L300 180M300 180L440 160M300 180L220 300M300 180L360 290" />
        </g>
        <circle cx="300" cy="180" r="13" fill="#161616" stroke="#ff5a5f" strokeWidth="2" />
      </g>
      <g fill="#161616" stroke="#f4f1ea" strokeWidth="1.5">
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
