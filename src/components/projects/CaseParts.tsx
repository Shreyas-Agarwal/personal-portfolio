import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Label, Node, Wrap } from "@/components/ui/sheet-marks";
import type { Project } from "@/data/projects";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Outlined action link, used for demo, presentation and external references. */
export function CaseAction({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex shrink-0 items-center gap-2 border border-ink px-5 py-3 text-[0.95rem] font-medium transition-colors hover:bg-ink hover:text-paper"
    >
      {children}
      <ExternalLink className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

/** Title block: sheet label, breadcrumb, title, subtitle, tags and actions. */
export function CaseHeader({
  project,
  kindLabel,
  actions,
}: {
  project: Project;
  kindLabel: string;
  actions?: ReactNode;
}) {
  return (
    <header className="border-b border-ink pt-8 pb-10 sm:pt-12 sm:pb-12 lg:pt-16 lg:pb-14">
      <Wrap>
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-x-[0.6rem]">
          <Link href="/works" className="label inline-flex items-center gap-2 hover:text-ink">
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Work
          </Link>
          <span className="label text-[#8a857a]">/</span>
          <span className="label text-ink">{kindLabel}</span>
        </nav>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[56rem]">
            <div className="mb-[1.4rem] flex items-center gap-[0.8rem]">
              <Node variant="signal" />
              <Label>W-10 · Case study</Label>
            </div>
            <h1 className="m-0 text-pretty font-serif text-[2.2rem] font-normal leading-[1.08] tracking-[-0.01em] sm:text-[3rem] lg:text-[4rem] lg:leading-[1.04]">
              {project.title}
            </h1>
            <p className="mt-6 mb-0 max-w-[44rem] font-serif text-[1.2rem] leading-[1.45] text-ink-2 lg:text-[1.4rem]">
              {project.subtitle}
            </p>
          </div>
          {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        </div>

        <ul className="m-0 mt-8 flex list-none flex-wrap gap-2 p-0">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="border border-tag-line px-[0.6rem] py-[0.1rem] text-[0.85rem] text-ink-2"
            >
              {tech}
            </li>
          ))}
        </ul>
      </Wrap>
    </header>
  );
}

/** Numbered section heading: mono letter, serif title, rule above. */
export function CaseSection({
  letter,
  title,
  children,
  className,
}: {
  letter: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("border-t border-ink pt-5", className)}>
      <div className="mb-4 flex items-baseline gap-[0.9rem]">
        <span className="label text-pub">§&nbsp;{letter}</span>
        <h2 className="m-0 font-serif text-[1.6rem] font-normal leading-[1.15] lg:text-[1.9rem]">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

/** Metric cells: ruled grid of value over label. */
export function Metrics({
  metrics,
  columns,
}: {
  metrics: Project["impactMetrics"];
  columns: "two" | "three";
}) {
  return (
    <dl
      className={cn(
        "m-0 grid grid-cols-1 border-t-2 border-ink",
        columns === "two" ? "sm:grid-cols-2" : "sm:grid-cols-3",
      )}
    >
      {metrics.map((m) => (
        <div
          key={m.label}
          className="border-b border-[#d8d3c6] py-5 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0"
        >
          <dd className="m-0 font-serif text-[2rem] leading-[1.1] tracking-[-0.01em] lg:text-[2.4rem]">
            {m.value}
          </dd>
          <dt className="label mt-2">{m.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/** Previous / next case cards and a link back to the register. */
export function CaseNav({ projectId }: { projectId: string }) {
  const idx = projects.findIndex((p) => p.id === projectId);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];

  const card = "block border border-ink px-[1.4rem] py-5 hover:bg-paper-2";
  return (
    <nav aria-label="Other case studies" className="border-t border-ink py-12">
      <Wrap>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {prev ? (
            <Link href={`/works/${prev.id}`} className={card}>
              <span className="label">← Previous</span>
              <div className="mt-[0.4rem] font-serif text-[1.25rem] leading-[1.25]">
                {prev.title}
              </div>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link href={`/works/${next.id}`} className={`${card} sm:text-right`}>
              <span className="label">Next →</span>
              <div className="mt-[0.4rem] font-serif text-[1.25rem] leading-[1.25]">
                {next.title}
              </div>
            </Link>
          )}
        </div>
        <Link href="/works" className="label mt-8 inline-block hover:text-ink">
          ← All work
        </Link>
      </Wrap>
    </nav>
  );
}
