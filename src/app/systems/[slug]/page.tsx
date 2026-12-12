import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ConceptMonographView } from "@/components/sections/systems/ConceptMonographView";
import { MermaidDiagram } from "@/components/ui/mermaid-diagram";
import { CONCEPTS, CONCEPTS_MAP } from "@/data/concepts";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const concept = CONCEPTS_MAP.get(slug);

  if (concept) {
    return {
      title: `${concept.title} | The Physics of Information Systems`,
      description: concept.oneLiner,
      openGraph: {
        title: `${concept.title} — Concept Monograph`,
        description: concept.oneLiner,
      },
    };
  }

  const filePath = path.join(process.cwd(), "content/docs", `${slug}.md`);
  if (!fs.existsSync(filePath)) return { title: "Not Found" };

  const fileContent = fs.readFileSync(filePath, "utf8");
  const { data } = matter(fileContent);

  return {
    title: `${data.title} — Systems Architecture`,
    description: data.subtitle || data.description,
  };
}

export async function generateStaticParams() {
  const conceptParams = CONCEPTS.map((concept) => ({ slug: concept.slug }));

  const docsDirectory = path.join(process.cwd(), "content/docs");
  let docParams: { slug: string }[] = [];
  if (fs.existsSync(docsDirectory)) {
    const filenames = fs.readdirSync(docsDirectory);
    docParams = filenames
      .filter((filename) => filename.endsWith(".md"))
      .map((filename) => ({
        slug: filename.replace(/\.md$/, ""),
      }));
  }

  return [...conceptParams, ...docParams];
}

export default async function SystemDocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const concept = CONCEPTS_MAP.get(slug);

  if (concept) {
    return <ConceptMonographView concept={concept} />;
  }

  const filePath = path.join(process.cwd(), "content/docs", `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const fileContent = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContent);

  return (
    <div
      data-header-theme="light"
      className="min-h-screen bg-[#F3F1EC] text-[#1a1a1a] selection:bg-black/10"
    >
      {/* System Header */}
      <header className="border-b border-neutral-200 bg-white/50 backdrop-blur-md">
        <div className="mx-auto max-w-4xl px-6 pt-14 pb-8 md:px-12">
          <Link
            href="/systems"
            className="group mb-6 inline-flex items-center gap-2 text-sm font-medium tracking-tight text-neutral-500 transition-colors hover:text-black"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Systems
          </Link>

          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-neutral-200 bg-neutral-100/50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                {data.category || "Architecture"}
              </span>
              <span className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-400">
                <Clock className="h-3 w-3" />
                {data.year || data.date?.split("-")[0] || new Date().getFullYear()}
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-black md:text-5xl lg:text-6xl">
                {data.title}
              </h1>
              {(data.subtitle || data.description) && (
                <p className="max-w-2xl text-xl leading-relaxed text-neutral-600">
                  {data.subtitle || data.description}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
              {data.tags && (
                <div className="flex flex-wrap gap-2">
                  {Array.isArray(data.tags)
                    ? data.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="flex items-center gap-1 text-[11px] font-medium text-neutral-500"
                        >
                          <Tag className="h-3 w-3" />
                          {tag}
                        </span>
                      ))
                    : null}
                </div>
              )}

              {data.github && (
                <a
                  href={data.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 shadow-sm transition-all hover:border-black hover:text-black"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.82 1.19 3.08 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                  View Repository
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Doc Content */}
      <main className="mx-auto max-w-4xl px-6 py-10 md:px-12">
        <article
          className="prose prose-neutral max-w-none 
                    prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-black
                    prose-h1:mt-16 prose-h1:mb-8 prose-h1:text-3xl
                    prose-h2:mt-12 prose-h2:mb-6 prose-h2:text-2xl
                    prose-p:text-lg prose-p:leading-relaxed prose-p:text-neutral-800
                    prose-strong:text-black
                    prose-blockquote:border-l-2 prose-blockquote:border-black prose-blockquote:bg-white/50 prose-blockquote:py-2 prose-blockquote:italic prose-blockquote:text-neutral-700
                    prose-code:rounded prose-code:bg-neutral-200/50 prose-code:px-1 prose-code:py-0.5 prose-code:font-mono prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
                    prose-pre:rounded-none prose-pre:border prose-pre:border-neutral-200 prose-pre:bg-white prose-pre:text-neutral-900
                    prose-table:border-collapse prose-table:border prose-table:border-neutral-300
                    prose-th:border prose-th:border-neutral-300 prose-th:bg-neutral-100/50 prose-th:p-3 prose-th:text-left
                    prose-td:border prose-td:border-neutral-200 prose-td:p-3
                    prose-hr:border-neutral-300
                    prose-li:text-neutral-800
                    "
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              code({ node, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || "");
                const isInline = !match && !String(children).includes("\n");

                return !isInline && match && match[1] === "mermaid" ? (
                  <MermaidDiagram code={String(children).replace(/\n$/, "")} />
                ) : (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              },
            }}
          >
            {content}
          </ReactMarkdown>
        </article>

        <footer className="mt-14 border-t border-neutral-200 pt-12">
          <div className="flex items-center justify-between">
            <Link
              href="/systems"
              className="group inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-black"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Systems
            </Link>
            <p className="text-sm text-neutral-400">
              &copy; {new Date().getFullYear()} Shreyas Agarwal
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
