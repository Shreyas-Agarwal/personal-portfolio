import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { CodeBlock } from "@/components/publication/blocks/CodeBlock";
import { Band, Chip, Label, Node, SectionRule, Wrap } from "@/components/ui/sheet-marks";
import { openGraph } from "@/lib/og/metadata";
import { absolute } from "@/lib/site";
import { authorRef, breadcrumbs, graph, PERSON_ID } from "@/lib/structured-data";
import { ZUGVOGEL, zugvogelUrl } from "@/lib/zugvogel";

export const metadata: Metadata = {
  alternates: { canonical: ZUGVOGEL.path },
  title: ZUGVOGEL.title,
  description: ZUGVOGEL.description,
  openGraph: openGraph({
    card: ZUGVOGEL.path,
    alt: ZUGVOGEL.title,
    url: ZUGVOGEL.path,
    title: ZUGVOGEL.title,
    description: ZUGVOGEL.description,
  }),
};

const INSTALL = "npm install zugvogel@beta react-native-nitro-modules";

const EXPO = `{
  "expo": {
    "plugins": [
      ["zugvogel", { "extensions": ["core_functions", "parquet"] }]
    ]
  }
}`;

const QUERY = `import { HybridDuckDB, DOCUMENTS_PATH } from 'zugvogel'

const db = HybridDuckDB.open(':memory:', {})

const result = await db.execute(
  \`SELECT route, avg(delay) AS avg_delay
   FROM '\${DOCUMENTS_PATH}/trips.parquet'
   GROUP BY route
   ORDER BY avg_delay DESC\`
)

result.toRows() // [{ route: '12', avg_delay: 3.8 }, ...]
db.close()`;

function Out({ href, children }: { href: string; children: ReactNode }) {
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

const FEATURES: Array<{ title: string; body: string }> = [
  {
    title: "Files on the phone",
    body: "SQL directly on Parquet, CSV, JSON and SQLite files, or on Parquet over HTTPS. No import step.",
  },
  {
    title: "Large results",
    body: "Stream rows in chunks, or read whole columns as typed arrays, so a big answer does not have to fit in memory at once.",
  },
  {
    title: "Fast inserts",
    body: "An appender that writes rows or columns in bulk, next to prepared statements and transactions.",
  },
  {
    title: "Search",
    body: "Full-text search and vector similarity search, through DuckDB’s own extensions.",
  },
  {
    title: "Only what you need",
    body: "You list the DuckDB extensions your app uses. The others are left out, which keeps the app smaller.",
  },
  {
    title: "Already compiled",
    body: "Android builds download DuckDB ready-made. In our CI, a debug build for both processor types then took under 7 minutes with Gradle cached. A from-scratch release build that compiled DuckDB took over 20 minutes for just one.",
  },
];

const QUESTIONS: Array<{ question: string; answer: ReactNode }> = [
  {
    question: "Can you run DuckDB in React Native?",
    answer:
      "Yes. Zugvogel builds DuckDB into the app as native code and gives JavaScript an API to query it. Queries run on the phone, so they also work without a connection.",
  },
  {
    question: "Does it work with Expo?",
    answer:
      "Yes, with a config plugin, from Expo SDK 59, which is still a preview release. It contains native code, so it needs a development build. It does not run in Expo Go.",
  },
  {
    question: "DuckDB or SQLite in a mobile app?",
    answer:
      "SQLite is better at many small reads and writes, such as settings, messages or app state. DuckDB is better at questions that scan many rows, such as totals, averages and joins across files. An app can use both: DuckDB can attach a SQLite database and query it without converting it. Close that database in your SQLite library first.",
  },
  {
    question: "How do you read a Parquet file in React Native?",
    answer:
      "Add the parquet extension, put the file in the app’s documents folder, and use its path as a table in SQL, as in the example above.",
  },
  {
    question: "Does it support iOS?",
    answer:
      "Not yet. The iOS code is included but untested, so the first releases are for Android 7 and newer, on 64-bit phones.",
  },
  {
    question: "How is it different from react-native-duckdb?",
    answer: (
      <>
        Zugvogel is a maintained fork of{" "}
        <Out href={ZUGVOGEL.original}>react-native-duckdb by Pranshu Chittora</Out>, who wrote the
        original library. The fork moves it to DuckDB 2.0.1 and DuckDB’s stable C interface, and
        downloads DuckDB instead of compiling it.
      </>
    ),
  },
];

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="m-0 font-serif text-[2rem] font-normal leading-[1.1] tracking-[-0.01em] sm:text-[2.2rem] lg:text-[2.6rem]">
      {children}
    </h2>
  );
}

const SPLIT =
  "grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-start lg:gap-16";

export default function ZugvogelPage() {
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "SoftwareSourceCode",
            "@id": `${zugvogelUrl}#software`,
            name: "Zugvogel",
            alternateName: "DuckDB for React Native",
            description: ZUGVOGEL.description,
            url: zugvogelUrl,
            image: absolute(ZUGVOGEL.image),
            codeRepository: ZUGVOGEL.source,
            programmingLanguage: ["TypeScript", "C++"],
            runtimePlatform: ["React Native", "Android"],
            license: "https://opensource.org/license/mit",
            isBasedOn: ZUGVOGEL.original,
            sameAs: [ZUGVOGEL.source, ZUGVOGEL.npm],
            keywords: [
              "DuckDB",
              "React Native",
              "Expo",
              "Parquet",
              "SQLite",
              "offline analytics",
              "Android",
            ],
            maintainer: authorRef,
          },
          {
            "@type": "WebPage",
            "@id": zugvogelUrl,
            url: zugvogelUrl,
            name: ZUGVOGEL.title,
            description: ZUGVOGEL.description,
            dateModified: ZUGVOGEL.updated,
            inLanguage: "en",
            mainEntity: { "@id": `${zugvogelUrl}#software` },
            author: { "@id": PERSON_ID },
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Work", path: "/works" },
            { name: "Zugvogel", path: ZUGVOGEL.path },
          ]),
        )}
      />

      <section className="pt-10 pb-8 sm:pt-14 sm:pb-10 lg:pt-20 lg:pb-12">
        <Wrap>
          <nav aria-label="Breadcrumb" className="mb-[1.8rem] flex items-center gap-[0.8rem]">
            <Node />
            <Link href="/works" className="label hover:text-ink">
              Work
            </Link>
            <span aria-hidden="true" className="label">
              /
            </span>
            <Label>Sheet L-02 · Zugvogel</Label>
          </nav>
          <h1 className="m-0 max-w-[60rem] font-serif text-[2.6rem] font-normal leading-[1.06] tracking-[-0.01em] sm:text-[3.5rem] sm:leading-[1.05] lg:text-[5rem] lg:leading-[1.03]">
            Zugvogel: DuckDB for <em>React Native</em>
          </h1>
          <p className="mt-[1.8rem] mb-0 max-w-[46rem] font-serif text-[1.2rem] leading-[1.4] text-ink-2 sm:text-[1.35rem] lg:text-[1.6rem]">
            An open-source library that runs the analytical database DuckDB inside a React Native or
            Expo app. SQL on Parquet, CSV, JSON and SQLite files, on the phone, without a server.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-[1.8rem] gap-y-[0.9rem]">
            <Chip>Beta, Android</Chip>
            <Out href={ZUGVOGEL.source}>Source on GitHub</Out>
            <Out href={ZUGVOGEL.npm}>Package on npm</Out>
            <Out href={ZUGVOGEL.docs}>Documentation</Out>
            <Out href={ZUGVOGEL.demo}>Demo app</Out>
          </div>
          <Image
            src={ZUGVOGEL.image}
            alt="Zugvogel: DuckDB for React Native. A bird in flight, drawn like a railway map."
            width={1920}
            height={660}
            priority
            sizes="(min-width: 1472px) 86rem, 100vw"
            className="mt-12 h-auto w-full border border-ink"
          />
        </Wrap>
      </section>

      <Band className="pt-8 sm:pt-8 lg:pt-8">
        <Wrap>
          <SectionRule />
          <div className={SPLIT}>
            <SectionTitle>Why put DuckDB on a phone</SectionTitle>
            <div className="font-serif text-[1.2rem] leading-[1.45] sm:text-[1.3rem] lg:text-[1.45rem]">
              <p className="mt-0 mb-[1.2rem]">
                A mobile app that shows analytics usually asks a server for every chart. Each filter
                is another request, and without signal there are no answers.
              </p>
              <p className="m-0">
                With the database in the app, the data is downloaded once and every question after
                that is answered on the phone. The name is German for{" "}
                <span className="hl">migratory bird</span>: it takes what it needs along.
              </p>
            </div>
          </div>
        </Wrap>
      </Band>

      <Band className="pt-8 sm:pt-8 lg:pt-8">
        <Wrap>
          <SectionRule />
          <SectionTitle>What it does</SectionTitle>
          <div className="mt-8 grid grid-cols-1 gap-[1.6rem] sm:grid-cols-2 lg:grid-cols-3 lg:gap-[2.4rem]">
            {FEATURES.map((f) => (
              <div key={f.title} className="border-t border-ink pt-[1.1rem]">
                <h3 className="m-0 mb-2 font-serif text-[1.5rem] font-normal leading-[1.2]">
                  {f.title}
                </h3>
                <p className="m-0 text-ink-2">{f.body}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </Band>

      <Band id="install" className="pt-8 sm:pt-8 lg:pt-8">
        <Wrap>
          <SectionRule />
          <div className={SPLIT}>
            <div>
              <SectionTitle>Install DuckDB in React Native or Expo</SectionTitle>
              <p className="mt-4 mb-0 max-w-[26rem] text-ink-2">
                It needs React Native 0.87 or newer, or Expo SDK 59. The{" "}
                <Out href={ZUGVOGEL.docs}>documentation</Out> covers apps without Expo.
              </p>
            </div>
            <div className="min-w-0">
              <h3 className="label mt-0 mb-2">1 · Add the packages</h3>
              <CodeBlock code={INSTALL} language="bash" />
              <h3 className="label mt-8 mb-2">2 · Choose extensions in app.json</h3>
              <CodeBlock code={EXPO} language="json" />
              <h3 className="label mt-8 mb-2">3 · Query a Parquet file</h3>
              <CodeBlock code={QUERY} language="ts" />
            </div>
          </div>
        </Wrap>
      </Band>

      <Band id="questions" className="pt-8 sm:pt-8 lg:pt-8">
        <Wrap>
          <SectionRule />
          <div className={SPLIT}>
            <SectionTitle>Questions</SectionTitle>
            <div className="border-t-2 border-ink">
              {QUESTIONS.map((q) => (
                <div key={q.question} className="border-b border-ink py-[1.4rem]">
                  <h3 className="m-0 mb-2 font-serif text-[1.4rem] font-normal leading-[1.25] lg:text-[1.6rem]">
                    {q.question}
                  </h3>
                  <p className="m-0 max-w-[46rem] text-ink-2">{q.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </Wrap>
      </Band>

      <Band className="pt-8 sm:pt-8 lg:pt-8">
        <Wrap>
          <SectionRule />
          <div className={SPLIT}>
            <SectionTitle>Where it stands</SectionTitle>
            <p className="m-0 font-serif text-[1.2rem] leading-[1.45] sm:text-[1.3rem] lg:text-[1.45rem]">
              The first beta contains DuckDB 2.0.1. Its 206 on-device tests pass on an Android 17
              phone, and on emulators with Android 7 and 17. Next come <code>1.0.0</code> and then
              iOS. If you try it, tell me what is missing: on{" "}
              <Out href={`${ZUGVOGEL.source}/issues`}>GitHub</Out> or in the{" "}
              <Out href={ZUGVOGEL.discussion}>DuckDB discussion</Out>. For the thinking behind it,
              read{" "}
              <Link
                href="/writing/field-notes/duckdb-is-an-execution-engine"
                className="border-b border-ink hover:text-alert"
              >
                why DuckDB is an execution engine, not storage
              </Link>
              .
            </p>
          </div>
        </Wrap>
      </Band>
    </>
  );
}
