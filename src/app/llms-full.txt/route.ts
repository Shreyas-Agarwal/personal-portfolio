import { blocksToPlainText } from "@/lib/publication/plain-text";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import { loadCorpus } from "@/lib/writing-corpus";

export const dynamic = "force-static";

/** The full text of every public publication, article and field note, in one plain-text file. */
export async function GET() {
  const items = await loadCorpus();

  const sections = items.map((i) =>
    [
      `# ${i.title}`,
      "",
      `URL: ${i.url}`,
      `Published: ${i.date.slice(0, 10)}`,
      ...(i.updated !== i.date ? [`Updated: ${i.updated.slice(0, 10)}`] : []),
      "",
      blocksToPlainText(i.blocks),
    ].join("\n"),
  );

  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    ...sections.map((s) => `${s}\n\n---\n`),
  ];
  return new Response(body.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
