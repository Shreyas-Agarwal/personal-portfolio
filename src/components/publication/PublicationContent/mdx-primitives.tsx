/**
 * MDX primitives — the typographic design system for the publication framework.
 *
 * Every standard markdown element maps to one of these. They carry the full
 * visual language from the landing page:
 *
 *   Newsreader (serif)     → narrative prose, headings
 *   IBM Plex Mono          → metadata, labels, code
 *   Inter                  → UI chrome only
 *
 *   #161616 charcoal       → the desk surface
 *   #ebe6da cream          → paper inserts
 *   ink on paper
 *   #c8102e                → red-orange accent (field notes, emphasis)
 *   #ebe6da                → elevated surface (tooltips, code)
 */

import Link from "next/link";
import { type ComponentPropsWithoutRef, isValidElement, type ReactNode } from "react";
import { MermaidDiagram } from "@/components/ui/mermaid-diagram";
import { plexMono, serif } from "@/lib/fonts";

// ─────────────────────────────────────────────────────────────────────────────
// Headings
// ─────────────────────────────────────────────────────────────────────────────

// The page header's title is the page's h1, so an h1 in the body is rendered as a section heading.
export function PubH1({ children, id }: { children?: ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className={`${serif.className} mt-12 mb-4 text-[2.4rem] font-normal leading-[1.1] tracking-[-0.01em] text-ink scroll-mt-24`}
    >
      {children}
    </h2>
  );
}

export function PubH2({ children, id }: { children?: ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className={`${serif.className} pub-h2 mt-12 mb-4 flex items-baseline gap-[0.9rem] border-t border-ink pt-5 text-[1.9rem] font-normal leading-[1.15] tracking-[-0.01em] text-ink scroll-mt-24`}
    >
      {children}
    </h2>
  );
}

export function PubH3({ children, id }: { children?: ReactNode; id?: string }) {
  return (
    <h3
      id={id}
      className={`${serif.className} mt-9 mb-3 text-[1.4rem] font-normal leading-snug text-ink scroll-mt-24`}
    >
      {children}
    </h3>
  );
}

export function PubH4({ children, id }: { children?: ReactNode; id?: string }) {
  return (
    <h4
      id={id}
      className={`${plexMono.className} mt-8 mb-3 text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ink-3 scroll-mt-24`}
    >
      {children}
    </h4>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Body text
// ─────────────────────────────────────────────────────────────────────────────

export function PubParagraph({ children }: { children?: ReactNode }) {
  return (
    <p className={`${serif.className} mb-5 text-[1.2rem] leading-[1.7] text-[#25231f]`}>
      {children}
    </p>
  );
}

export function PubBlockquote({ children }: { children?: ReactNode }) {
  return (
    <blockquote className="my-8 border-l-4 border-signal bg-paper-2 px-5 py-4">
      <div className={`${serif.className} text-[1.3rem] leading-[1.45] text-ink`}>{children}</div>
    </blockquote>
  );
}

export function PubStrong({ children }: { children?: ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

export function PubEm({ children }: { children?: ReactNode }) {
  return <em className="italic">{children}</em>;
}

export function PubA({
  href: rawHref,
  id,
  children,
  resolveHref,
}: {
  href?: string;
  id?: string;
  children?: ReactNode;
  /** Resolves relative links against the document being rendered (see the publication page) */
  resolveHref?: (href: string) => string;
}) {
  const href = rawHref && resolveHref ? resolveHref(rawHref) : rawHref;
  const cls = "border-b border-pub text-ink transition-colors hover:bg-pub-tint";

  // External links → new tab
  if (!href || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a id={id} href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  // Pure same-page hash links (footnote refs/backrefs, TOC anchors) → plain <a>.
  // next/link intercepts the click and does its own client-side routing even
  // when the pathname is unchanged, which pre-empts the browser's native
  // anchor-jump behavior — the URL hash updates but the page never scrolls.
  // A plain anchor lets the browser handle the jump itself, unconditionally.
  if (href.startsWith("#")) {
    return (
      <a id={id} href={href} className={cls}>
        {children}
      </a>
    );
  }

  // Internal links (relative or absolute path) → Next.js client navigation
  // Footnote refs/backrefs carry an `id` that the paired anchor jumps to
  // (e.g. `#user-content-fn-1`) — dropping it here would silently break
  // every footnote jump-link in both directions.
  return (
    <Link id={id} href={href} className={cls}>
      {children}
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Lists
// ─────────────────────────────────────────────────────────────────────────────

export function PubUl({ children }: { children?: ReactNode }) {
  return <ul className="mb-6 ml-0 space-y-2 pl-0">{children}</ul>;
}

export function PubOl({ children }: { children?: ReactNode }) {
  return <ol className="mb-6 ml-0 list-none space-y-2 pl-0 [counter-reset:pub-ol]">{children}</ol>;
}

export function PubLi({ id, children }: { id?: string; children?: ReactNode }) {
  return (
    <li
      id={id}
      className={`${serif.className} relative flex gap-3 text-[1.12rem] leading-[1.7] text-[#25231f]`}
    >
      <span
        className={`${plexMono.className} mt-1 shrink-0 text-[10px] text-pub`}
        aria-hidden="true"
      >
        —
      </span>
      <span>{children}</span>
    </li>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Divider
// ─────────────────────────────────────────────────────────────────────────────

export function PubHr() {
  return (
    <div className="my-14 flex items-center gap-4">
      <div className="h-px flex-1 bg-ink" />
      <span className={`${plexMono.className} text-xs text-ink-3`} aria-hidden="true">
        §
      </span>
      <div className="h-px flex-1 bg-ink" />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Code
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Inline code — used inside paragraphs. Never a block.
 */
export function PubCode({ children, className, ...props }: ComponentPropsWithoutRef<"code">) {
  // Block code is wrapped in <pre>; inline code has no parent <pre>
  const isInline = !className?.includes("language-");
  if (isInline) {
    return (
      <code
        className={`${plexMono.className} bg-paper-2 px-[0.35rem] py-[0.05rem] text-[0.84em] text-ink`}
        {...props}
      >
        {children}
      </code>
    );
  }
  // Block code — let <pre> handle the outer wrapper
  return (
    <code className={className} {...props}>
      {children}
    </code>
  );
}

import { CopyButton } from "@/components/publication/blocks/CopyButton";

function extractCodeText(node: unknown): string {
  if (node === undefined || node === null) return "";
  if (typeof node === "string") return node;
  if (typeof node === "number" || typeof node === "boolean") return String(node);
  if (Array.isArray(node)) return node.map(extractCodeText).join("");
  if (typeof node === "object") {
    const obj = node as Record<string, unknown>;
    if (obj.props && typeof obj.props === "object") {
      const props = obj.props as Record<string, unknown>;
      if (props.children !== undefined) return extractCodeText(props.children);
      if (typeof props.value === "string") return props.value;
    }
    if (typeof obj.value === "string") return obj.value;
  }
  return "";
}

export function PubPre({ children, ...props }: ComponentPropsWithoutRef<"pre">) {
  let language = "text";
  let filename: string | undefined;

  const rawProps = props as Record<string, unknown>;
  if (typeof rawProps["data-language"] === "string") {
    language = rawProps["data-language"];
  }
  if (typeof rawProps["data-filename"] === "string") {
    filename = rawProps["data-filename"];
  }
  if (typeof rawProps.filename === "string") {
    filename = rawProps.filename;
  }

  if (isValidElement(children)) {
    const childProps = children.props as Record<string, unknown>;
    if (childProps?.className && typeof childProps.className === "string") {
      const match = childProps.className.match(/language-(\w+)/);
      if (match) language = match[1];
    }
    if (typeof childProps.filename === "string") {
      filename = childProps.filename;
    }
  }

  const rawText = extractCodeText(children).trim();

  if (language === "mermaid") {
    return <MermaidDiagram code={rawText} />;
  }

  return (
    <div className="group/pre my-8 overflow-hidden border border-[#161616] bg-[#ebe6da] ">
      {/* ── Header Bar ── */}
      <div className="flex items-center justify-between border-b border-[#161616] bg-[#e0dacb] px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span
            className={`${plexMono.className} text-[9px] font-bold uppercase tracking-[0.18em] text-[#161616]/70`}
          >
            {language}
          </span>
          {filename && (
            <>
              <span className="text-[#161616]/25" aria-hidden="true">
                /
              </span>
              <span className={`${plexMono.className} text-[11px] font-semibold text-[#161616]/90`}>
                {filename}
              </span>
            </>
          )}
        </div>

        <CopyButton text={rawText} theme="paper" />
      </div>

      <pre
        className={`${plexMono.className} overflow-x-auto bg-[#ebe6da] p-5 text-[13px] leading-relaxed text-[#161616] whitespace-pre`}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Table
// ─────────────────────────────────────────────────────────────────────────────

export function PubTable({ children }: { children?: ReactNode }) {
  return (
    <div className="my-8 overflow-x-auto">
      <table className="w-full border-collapse text-sm">{children}</table>
    </div>
  );
}

export function PubThead({ children }: { children?: ReactNode }) {
  return <thead className="border-b-2 border-ink">{children}</thead>;
}

export function PubTbody({ children }: { children?: ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function PubTr({ children }: { children?: ReactNode }) {
  return <tr className="border-b border-[#d8d3c6] last:border-0">{children}</tr>;
}

export function PubTh({ children }: { children?: ReactNode }) {
  return (
    <th
      className={`${plexMono.className} px-4 py-3 text-left text-[10px] font-medium uppercase tracking-[0.14em] text-ink-3`}
    >
      {children}
    </th>
  );
}

export function PubTd({ children }: { children?: ReactNode }) {
  return (
    <td className={`${serif.className} px-4 py-3 text-[15px] leading-relaxed text-ink-2`}>
      {children}
    </td>
  );
}
