import Link from "next/link";
import type { ReactNode } from "react";
import { Wrap } from "@/components/ui/sheet-marks";
import { Cities, Ecology, Fiction, Movement } from "./figures";

interface Theme {
  /** Accent: numeral, rule and link underline */
  accent: string;
  /** Darker shade of the accent, for small labels */
  ink: string;
  /** Chapter background */
  ground: string;
  /** Photo placeholder fill */
  photo: string;
}

const THEMES = {
  movement: { accent: "#d4672a", ink: "#8a3d12", ground: "#f8e3d6", photo: "#efc9b2" },
  ecology: { accent: "#4a7a34", ink: "#2f5420", ground: "#e2ead8", photo: "#cbd9bd" },
  cities: { accent: "#1c5aa6", ink: "#123d73", ground: "#dce5f2", photo: "#c3d2e8" },
  fiction: { accent: "#6a3577", ink: "#3e1d47", ground: "#e9dfec", photo: "#d9c7de" },
} satisfies Record<string, Theme>;

/** Stand-in for a photograph, labelled with what belongs there. */
function PhotoSlot({
  label,
  fill,
  aspect,
  className,
}: {
  label: string;
  fill: string;
  aspect: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex w-full items-center justify-center p-4 text-center font-mono text-[0.8rem] uppercase tracking-[0.08em] text-ink ${className ?? ""}`}
      style={{ background: fill, aspectRatio: aspect }}
    >
      {label}
    </div>
  );
}

interface ChapterProps {
  id: string;
  number: string;
  name: string;
  theme: Theme;
  scene: string;
  took: string;
  shows: ReactNode;
  /** Whether the text column comes first (true) or the figure does */
  textFirst: boolean;
  figure: ReactNode;
  /** Photo under the text, or beside the figure when `photoBesideFigure` */
  photo: { label: string; aspect: string };
  photoBesideFigure?: boolean;
}

function Chapter({
  id,
  number,
  name,
  theme,
  scene,
  took,
  shows,
  textFirst,
  figure,
  photo,
  photoBesideFigure,
}: ChapterProps) {
  const text = (
    <div>
      <div className="flex items-end gap-[1.2rem]">
        <span
          className="font-serif text-[4rem] font-normal leading-[0.8] sm:text-[5rem] lg:text-[7rem]"
          style={{ color: theme.accent }}
        >
          {number}
        </span>
        <span className="label pb-[0.4rem]" style={{ color: theme.ink }}>
          {name}
        </span>
      </div>
      <p className="mt-[1.4rem] mb-8 font-serif text-[1.25rem] leading-[1.4] sm:text-[1.4rem] lg:text-[1.7rem]">
        {scene}
      </p>
      <div
        className="grid grid-cols-1 gap-[0.35rem] border-t pt-[1.4rem] sm:grid-cols-[9rem_1fr] sm:gap-x-[1.6rem] sm:gap-y-[1.1rem]"
        style={{ borderColor: theme.accent }}
      >
        <span className="label" style={{ color: theme.ink }}>
          What I took
        </span>
        <p className="m-0 mb-4 text-base sm:mb-0 sm:text-[1.05rem]">{took}</p>
        <span className="label" style={{ color: theme.ink }}>
          Where it shows
        </span>
        <p className="m-0 mb-4 text-base sm:mb-0 sm:text-[1.05rem]">{shows}</p>
      </div>
      {!photoBesideFigure && (
        <PhotoSlot
          label={photo.label}
          fill={theme.photo}
          aspect={photo.aspect}
          className="mt-[1.8rem]"
        />
      )}
    </div>
  );

  const visual = photoBesideFigure ? (
    <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <PhotoSlot label={photo.label} fill={theme.photo} aspect={photo.aspect} />
      {figure}
    </div>
  ) : (
    figure
  );

  return (
    <section
      id={id}
      className="border-t-[1.5px] border-ink py-16 lg:py-24"
      style={{ background: theme.ground }}
    >
      <Wrap>
        <div className="grid grid-cols-1 gap-[2.4rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[4.5rem]">
          {textFirst ? (
            <>
              {text}
              {visual}
            </>
          ) : (
            <>
              {visual}
              {text}
            </>
          )}
        </div>
      </Wrap>
    </section>
  );
}

function SheetLink({
  href,
  accent,
  children,
}: {
  href: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} style={{ boxShadow: `inset 0 -2px 0 ${accent}` }}>
      {children}
    </Link>
  );
}

export function Chapters() {
  const t = THEMES;
  return (
    <>
      <Chapter
        id="movement"
        number="01"
        name="Movement"
        theme={t.movement}
        textFirst
        photoBesideFigure
        photo={{ label: "Photo · you, mid-dance", aspect: "4 / 5" }}
        scene="A social floor, a partner I had never met, a song neither of us chose. Four minutes later we had made something that looked rehearsed. Nobody agreed on it. We negotiated it, through weight, timing and a little tension, one beat at a time."
        took="Coordination is not agreed up front. It is negotiated continuously, and a good system leaves room for that."
        shows={
          <>
            <SheetLink href="/works#d01" accent={t.movement.accent}>
              Sheet D-01
            </SheetLink>
            : the pipeline’s stages never trust each other’s timing. They hand off through a ledger,
            beat by beat.
          </>
        }
        figure={<Movement className="w-full" />}
      />
      <Chapter
        id="ecology"
        number="02"
        name="Ecology"
        theme={t.ecology}
        textFirst={false}
        photo={{ label: "Photo · ETH, lab or field", aspect: "3 / 2" }}
        scene="At ETH Zürich I would remove one insect from a simulated meadow and watch. Usually nothing happened. Sometimes a single removal took plants with it, because they had nobody else to rely on."
        took="A system’s strength lives in its connections, not its parts. Find the keystones before they find you."
        shows={
          <>
            <SheetLink href="/works#n01" accent={t.ecology.accent}>
              Sheet N-01
            </SheetLink>
            , and every failure path I design: I start by asking what has nobody else.
          </>
        }
        figure={<Ecology className="w-full" />}
      />
      <Chapter
        id="cities"
        number="03"
        name="Cities"
        theme={t.cities}
        textFirst
        photo={{ label: "Photo · a platform, a city you walked", aspect: "3 / 2" }}
        scene="On a platform in Zürich, the train left on the second it was promised. It struck me that a timetable is a contract between millions of strangers who will never meet, and that it only works because someone decided, years ago, how all of them would behave."
        took="Infrastructure is frozen decisions about people. So decide carefully what you freeze."
        shows={
          <>
            <SheetLink href="/works#d02" accent={t.cities.accent}>
              Sheet D-02
            </SheetLink>
            : the analytics engine’s design record lists, before anything else, what it will never
            own.
          </>
        }
        figure={<Cities className="w-full" />}
      />
      <Chapter
        id="fiction"
        number="04"
        name="Fiction"
        theme={t.fiction}
        textFirst={false}
        photo={{ label: "Photo · your bookshelf", aspect: "3 / 2" }}
        scene="I have always read fantasy for the map at the front of the book. The plot was fine. I wanted to know how the economy worked, who collected the taxes, and why the border sat exactly where it did."
        took="Good worlds and good architecture run on the same thing: rules that hold everywhere, even where nobody is looking."
        shows="This site. Every page is a sheet, every colour has one job, and the register holds everything together."
        figure={<Fiction className="w-full" />}
      />
    </>
  );
}
