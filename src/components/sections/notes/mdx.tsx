import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/** MDX element styling for a field note: serif prose, ink on the note's warm paper. */

const heading = "scroll-mt-28 font-serif font-normal leading-[1.15] tracking-[-0.01em] text-ink";

type Kids = { children?: ReactNode; id?: string };

// A note's own title is the page's h1, so an h1 in the body is rendered as a section heading.
export function NoteH1({ children, id }: Kids) {
  return (
    <h2 id={id} className={`${heading} mt-10 mb-4 text-[1.6rem] lg:text-[1.9rem]`}>
      {children}
    </h2>
  );
}

export function NoteH2({ children, id }: Kids) {
  return (
    <h2 id={id} className={`${heading} mt-10 mb-4 text-[1.6rem] lg:text-[1.9rem]`}>
      {children}
    </h2>
  );
}

export function NoteH3({ children, id }: Kids) {
  return (
    <h3 id={id} className={`${heading} mt-8 mb-3 text-[1.3rem] lg:text-[1.5rem]`}>
      {children}
    </h3>
  );
}

export function NoteParagraph({ children }: { children?: ReactNode }) {
  return <p className="mb-[1.3rem]">{children}</p>;
}

export function NoteBlockquote({ children }: { children?: ReactNode }) {
  return (
    <blockquote className="my-7 border-l-4 border-ink pl-5 italic text-ink-2 [&>p:last-child]:mb-0">
      {children}
    </blockquote>
  );
}

export function NoteStrong({ children }: { children?: ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

export function NoteEm({ children }: { children?: ReactNode }) {
  return <em className="italic">{children}</em>;
}

const linkClass =
  "underline decoration-ink-3 underline-offset-[0.22em] hover:decoration-ink hover:decoration-2";

export function NoteA({ href, children, ...rest }: ComponentPropsWithoutRef<"a">) {
  if (!href || /^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} className={linkClass} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} className={linkClass} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

export function NoteUl({ children }: { children?: ReactNode }) {
  return <ul className="mb-[1.3rem] list-disc space-y-2 pl-6 marker:text-ink-3">{children}</ul>;
}

export function NoteOl({ children }: { children?: ReactNode }) {
  return (
    <ol className="mb-[1.3rem] list-decimal space-y-2 pl-6 marker:font-mono marker:text-ink-3">
      {children}
    </ol>
  );
}

export function NoteLi({ children }: { children?: ReactNode }) {
  return <li className="pl-1">{children}</li>;
}

export function NoteHr() {
  return <hr className="my-10 border-0 border-t border-ink" />;
}

export function NoteCode({ children, className, ...props }: ComponentPropsWithoutRef<"code">) {
  if (className?.includes("language-")) {
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  }
  return (
    <code
      className="border border-tag-line bg-paper-2 px-[0.35em] py-[0.05em] font-mono text-[0.85em] text-ink"
      {...props}
    >
      {children}
    </code>
  );
}

export function NotePre({ children, ...props }: ComponentPropsWithoutRef<"pre">) {
  return (
    <pre
      className="my-7 overflow-x-auto border border-ink bg-paper-2 p-4 font-mono text-[0.85rem] leading-relaxed text-ink whitespace-pre [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[1em]"
      {...props}
    >
      {children}
    </pre>
  );
}

export const NOTE_MDX_COMPONENTS = {
  h1: NoteH1,
  h2: NoteH2,
  h3: NoteH3,
  p: NoteParagraph,
  blockquote: NoteBlockquote,
  pre: NotePre,
  code: NoteCode,
  ul: NoteUl,
  ol: NoteOl,
  li: NoteLi,
  hr: NoteHr,
  strong: NoteStrong,
  em: NoteEm,
  a: NoteA,
} as const;
