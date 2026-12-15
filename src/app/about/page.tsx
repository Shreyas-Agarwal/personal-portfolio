import type { Metadata } from "next";
import { Chapters } from "@/components/sections/about/Chapters";
import { Hero } from "@/components/sections/about/Hero";
import { Now } from "@/components/sections/about/Now";
import { Thread } from "@/components/sections/about/Thread";
import { openGraph } from "@/lib/og/metadata";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About Shreyas, a data and systems engineer",
  description:
    "A data and systems engineer in Kolkata, and the four parts of life that taught me how to build: movement, ecology, cities and fiction.",
  openGraph: openGraph({
    url: "/about",
    title: "About Shreyas, a data and systems engineer | Shreyas Agarwal",
    description:
      "The best-coordinated system I know has two people, no plan and no words. The parts of my life that taught me how to build.",
  }),
};

export default function AboutPage() {
  return (
    <>
      <Hero />
      <Chapters />
      <Thread />
      <Now />
    </>
  );
}
