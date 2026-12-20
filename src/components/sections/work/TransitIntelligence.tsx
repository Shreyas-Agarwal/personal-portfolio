import Image from "next/image";
import { Chip } from "@/components/ui/sheet-marks";
import { CaseSheet } from "./CaseSheet";

const SITE = "https://transit.agarwal.systems";
const SOURCE = "https://github.com/Shreyas-Agarwal/transit-intelligence";

const VIEWS = [
  {
    src: "/transit-intelligence/analysis.jpg",
    href: `${SITE}/analysis`,
    title: "Weak points",
    alt: "Map of Zurich marking the stations that would cut others off if they closed.",
  },
  {
    src: "/transit-intelligence/delays.jpg",
    href: `${SITE}/delays`,
    title: "Delays",
    alt: "Map of Zurich showing what follows when line 9 is held at Paradeplatz for 8 minutes.",
  },
];

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="border-b border-ink hover:text-alert"
    >
      {children}
    </a>
  );
}

function Views({ layout }: { layout: string }) {
  return (
    <div className={layout}>
      {VIEWS.map((v) => (
        <a
          key={v.src}
          href={v.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block hover:text-alert"
        >
          <Image
            src={v.src}
            alt={v.alt}
            width={1440}
            height={900}
            sizes="(min-width: 1024px) 30rem, (min-width: 640px) 50vw, 100vw"
            className="h-auto w-full border border-ink"
          />
          <span className="label mt-[0.5rem] block underline">{v.title} ↗</span>
        </a>
      ))}
    </div>
  );
}

export function TransitIntelligence() {
  return (
    <CaseSheet
      id="l01"
      sheet="Sheet L-01 · Labs"
      title="How far a transit network reaches, and what it cannot lose"
      facts={[
        { label: "Project", value: "Transit Intelligence" },
        { label: "Setting", value: "All of Switzerland, open timetable data" },
        { label: "Site", value: <Out href={SITE}>transit.agarwal.systems</Out> },
        { label: "Source", value: <Out href={SOURCE}>GitHub</Out> },
        { label: "Status", value: <Chip tone="live">Live site</Chip> },
      ]}
      rows={[
        {
          label: "Situation",
          marker: "node",
          body: "A transit map shows where the lines go. It does not show how far you can get from a stop at 11 at night, which stations the network cannot lose, or what one held tram does to the others.",
        },
        {
          label: "Constraint",
          marker: "node",
          body: "The national timetable: 34,735 stations and every scheduled trip, processed on one machine with about 3 GB of memory. Every station is an origin, at 18 times of day and week.",
        },
        {
          label: "Decision",
          marker: "gate",
          body: "A routing engine in Rust, checked against an independent search on 400 random timetables, does the heavy work once, ahead of time. The results go onto H3 hexagons and into small static files that the browser queries and replays itself.",
        },
        {
          label: "Result",
          marker: "signal",
          body: (
            <>
              <span className="hl">208,410 journeys searched in 28 seconds.</span> At 23:00 on a
              weekday, 40% of the stations with service at noon reach fewer than 10 places within an
              hour. The median station in canton Zürich reaches 678 places in an hour; in Obwalden,
              17. In Zürich, 43 of 1,528 stations are single points of failure, and a tram held ten
              times longer passes on more than 300 times the lateness.
            </>
          ),
        },
        {
          label: "Not built",
          marker: "not-built",
          muted: true,
          body: "Live data, and population. Everything comes from the scheduled timetable, with no signals, track layout or passengers, and a hexagon is weighted by land, not by the people living in it. That comes next. Compare places with it; do not predict minutes.",
        },
      ]}
      figure={{
        wide: <Views layout="grid grid-cols-2 gap-4" />,
        narrow: <Views layout="grid grid-cols-1 gap-4" />,
        caption: "Fig. 7 · The same network, closed and delayed",
      }}
    />
  );
}
