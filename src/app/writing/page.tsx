import type { Metadata } from "next";
import {
  CurrentlyReading,
  Hero,
  Lifecycle,
  Notebook,
  Programs,
  ThreeWaysIn,
} from "@/components/sections/writing/Library";
import { WritingTabs } from "@/components/writing/WritingTabs";
import { openGraph } from "@/lib/og/metadata";

export const metadata: Metadata = {
  alternates: { canonical: "/writing" },
  title: "Writing on data systems and architecture",
  description:
    "Publications, individual articles, and Field Notes — finished essays and ideas still in motion.",
  openGraph: openGraph({
    url: "/writing",
    title: "Writing on data systems and architecture | Shreyas Agarwal",
    description:
      "Publications, individual articles, and Field Notes — finished essays and ideas still in motion.",
  }),
};

export default function WritingPage() {
  return (
    <>
      <WritingTabs active="all" />
      <Hero />
      <Lifecycle />
      <ThreeWaysIn />
      <CurrentlyReading />
      <Notebook />
      <Programs />
    </>
  );
}
