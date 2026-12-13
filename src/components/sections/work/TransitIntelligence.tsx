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
      title="What a transit network cannot lose"
      facts={[
        { label: "Project", value: "Transit Intelligence" },
        { label: "Setting", value: "Zurich, open timetable data" },
        { label: "Site", value: <Out href={SITE}>transit.agarwal.systems</Out> },
        { label: "Source", value: <Out href={SOURCE}>GitHub</Out> },
        { label: "Status", value: <Chip tone="live">Live site</Chip> },
      ]}
      rows={[
        {
          label: "Situation",
          marker: "node",
          body: "A transit map shows where the lines go. It does not show which stations the network cannot lose, or what one held tram does to the others.",
        },
        {
          label: "Constraint",
          marker: "node",
          body: "The national timetable, around 50 million stop times, processed on one machine with about 3 GB of memory.",
        },
        {
          label: "Decision",
          marker: "gate",
          body: "Do the heavy work once, ahead of time. Publish small static files, and let the browser query them and replay delays itself.",
        },
        {
          label: "Result",
          marker: "signal",
          body: (
            <>
              <span className="hl">43 of 1,528 stations</span> are single points of failure,
              counting walks up to 250 m. Those 1,528 are the connected weekday network, out of
              1,580 stations in all. In simulation, 53% of 5-minute holds in the morning peak make
              no other trip late. At 8 minutes, only 21% do.
            </>
          ),
        },
        {
          label: "Not built",
          marker: "not-built",
          muted: true,
          body: "Live data. All of it comes from the scheduled timetable for the year that ended on 12/12/2026 (snapshot of 10/12/2026), with no signals, track layout or passengers. Compare places with it; do not predict minutes.",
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
