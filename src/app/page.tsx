import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/sections/home/Hero";
import { Networks } from "@/components/sections/home/Networks";
import { Pipeline } from "@/components/sections/home/Pipeline";
import { Stats } from "@/components/sections/home/Stats";
import { Tiles } from "@/components/sections/home/Tiles";
import { WorkRegister } from "@/components/sections/home/WorkRegister";
import { WritingTeaser } from "@/components/sections/home/WritingTeaser";
import { openGraph } from "@/lib/og/metadata";
import { SITE_DESCRIPTION } from "@/lib/site";
import { graph, personNode, websiteNode } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description: SITE_DESCRIPTION,
  openGraph: openGraph({
    url: "/",
    title: "Shreyas Agarwal | Data & Systems Engineer",
    description:
      "Decision engines, data pipelines, AEC platforms. Case studies, simulations, and research.",
  }),
};

export default function Home() {
  return (
    <>
      <JsonLd data={graph(websiteNode(), personNode())} />
      <Hero />
      <Stats />
      <WorkRegister />
      <Pipeline />
      <Tiles />
      <Networks />
      <WritingTeaser />
    </>
  );
}
