import type { PublicationArticle } from "@/lib/publication/types";

const TYPE_LABELS: Record<string, string> = {
  "case-study": "Case Study",
  research: "Research",
  "adr-collection": "ADR Collection",
  essay: "Essay",
  "white-paper": "White Paper",
  "architecture-notes": "Architecture Notes",
  "architecture-note": "Architecture Note",
  "design-review": "Design Review",
  rfc: "RFC",
  "research-series": "Research Series",
  "research-note": "Research Note",
};

export function typeLabel(type: string): string {
  return TYPE_LABELS[type] ?? type.replace(/-/g, " ");
}

export const UNAFFILIATED = "Unaffiliated";

/** Short date, e.g. "6 Aug 2026". UTC so the day never shifts by timezone. */
export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function programOf(p: { program?: string }): string {
  return p.program?.trim() || UNAFFILIATED;
}

/** Research programs, largest first, then alphabetical. */
export function countPrograms(items: { program?: string }[]): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const it of items) map.set(programOf(it), (map.get(programOf(it)) ?? 0) + 1);
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Document types, most common first, then alphabetical. */
export function countTypes(pubs: { type: string }[]): { type: string; count: number }[] {
  const map = new Map<string, number>();
  for (const p of pubs) map.set(p.type, (map.get(p.type) ?? 0) + 1);
  return [...map.entries()]
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count || typeLabel(a.type).localeCompare(typeLabel(b.type)));
}

export function articlesOf(
  articles: PublicationArticle[],
  publicationId: string,
): PublicationArticle[] {
  return articles.filter((a) => a.publicationId === publicationId);
}

const NUMBER_WORDS = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
];

/** "Twelve" for 12, the digits beyond that. Capitalised. */
export function wordNumber(n: number): string {
  const w = NUMBER_WORDS[n] ?? String(n);
  return w.charAt(0).toUpperCase() + w.slice(1);
}

export function plural(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`;
}
