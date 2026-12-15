export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://agarwal.systems").replace(
  /\/$/,
  "",
);
export const SITE_HOST = new URL(SITE_URL).host;
export const SITE_NAME = "Shreyas Agarwal";
export const SITE_DESCRIPTION =
  "Shreyas Agarwal, data and systems engineer: data pipelines, analytics engines and decision systems, plus long-form writing on data architecture and infrastructure.";
export const AUTHOR = "Shreyas Agarwal";

/** Crawlers that fetch pages to train models, to answer searches, or on a user's behalf. */
export const AI_CRAWLERS = [
  // OpenAI: training, search index, and user-triggered fetches
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic: training, search index, and user-triggered fetches
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  // Others
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
  "DuckAssistBot",
  "MistralAI-User",
];

export function absolute(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
