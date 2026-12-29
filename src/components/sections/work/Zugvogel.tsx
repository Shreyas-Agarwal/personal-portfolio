import Image from "next/image";
import Link from "next/link";
import { Chip } from "@/components/ui/sheet-marks";
import { ZUGVOGEL } from "@/lib/zugvogel";
import { CaseSheet } from "./CaseSheet";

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

function Banner() {
  return (
    <Image
      src={ZUGVOGEL.image}
      alt="Zugvogel: DuckDB for React Native. A bird in flight, drawn like a railway map."
      width={1920}
      height={660}
      sizes="(min-width: 1024px) 60rem, 100vw"
      className="h-auto w-full border border-ink"
    />
  );
}

export function Zugvogel() {
  return (
    <CaseSheet
      id="l02"
      sheet="Sheet L-02 · Labs"
      title="An analytical database that travels with the app"
      facts={[
        { label: "Project", value: "Zugvogel" },
        { label: "Setting", value: "DuckDB inside React Native apps" },
        { label: "Role", value: "Maintainer" },
        {
          label: "Page",
          value: (
            <Link href={ZUGVOGEL.path} className="border-b border-ink hover:text-alert">
              How it works and how to install it
            </Link>
          ),
        },
        { label: "Package", value: <Out href={ZUGVOGEL.npm}>npm</Out> },
        { label: "Source", value: <Out href={ZUGVOGEL.source}>GitHub</Out> },
        { label: "Demo", value: <Out href={ZUGVOGEL.demo}>Querfold</Out> },
        { label: "Status", value: <Chip>Beta, Android</Chip> },
      ]}
      rows={[
        {
          label: "Situation",
          marker: "node",
          body: "A phone app that shows analytics usually asks a server for every chart. Without signal, there are no answers.",
        },
        {
          label: "Constraint",
          marker: "node",
          body: (
            <>
              A good <Out href={ZUGVOGEL.original}>open-source library by Pranshu Chittora</Out>{" "}
              already put DuckDB in React Native, but it had stopped at an older DuckDB, and every
              app had to compile the whole database.
            </>
          ),
        },
        {
          label: "Decision",
          marker: "gate",
          body: "Fork it and keep it current. Move to DuckDB’s stable C interface so upgrades stay small, and publish DuckDB already compiled.",
        },
        {
          label: "Result",
          marker: "signal",
          body: (
            <>
              SQL on Parquet, CSV, JSON and SQLite files, on the phone, with DuckDB 2.0.1. A CI
              release build that compiled it from scratch took over 20 minutes per processor type.
              With it downloaded, a debug build for both took under 7, with Gradle cached.{" "}
              <span className="hl">206 tests pass on a real phone</span>, and on the oldest and
              newest Android versions it supports.
            </>
          ),
        },
        {
          label: "Not built",
          marker: "not-built",
          muted: true,
          body: "iOS. The code is there, but it is untested, so the first releases are for Android only.",
        },
      ]}
      figure={{
        wide: <Banner />,
        narrow: <Banner />,
        caption: "Fig. 8 · Zugvogel, German for migratory bird",
      }}
    />
  );
}
