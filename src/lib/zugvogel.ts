import { absolute } from "@/lib/site";

/** Facts about Zugvogel shared by its page, its sheet on /works, the sitemap and llms.txt. */
export const ZUGVOGEL = {
  path: "/works/zugvogel",
  title: "Zugvogel: DuckDB for React Native and Expo",
  description:
    "Run DuckDB inside a React Native or Expo app. Query Parquet, CSV, JSON and SQLite files with SQL on the phone, offline. Open source, in beta for Android.",
  /** The date the page's copy last changed, not the build date. */
  updated: "2026-12-29",
  image: "/zugvogel/banner.jpg",
  source: "https://github.com/Shreyas-Agarwal/zugvogel",
  docs: "https://github.com/Shreyas-Agarwal/zugvogel/tree/main/docs",
  npm: "https://www.npmjs.com/package/zugvogel",
  demo: "https://github.com/Shreyas-Agarwal/querfold",
  original: "https://github.com/pranshuchittora/react-native-duckdb",
  discussion: "https://github.com/duckdb/duckdb/discussions/30993",
} as const;

export const zugvogelUrl = absolute(ZUGVOGEL.path);
