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

export const metadata: Metadata = {
  alternates: { canonical: "/writing" },
  title: "Writing",
  description:
    "Publications, individual articles, and Field Notes — finished essays and ideas still in motion.",
  openGraph: {
    title: "Writing | Shreyas Agarwal",
    description:
      "Publications, individual articles, and Field Notes — finished essays and ideas still in motion.",
  },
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
