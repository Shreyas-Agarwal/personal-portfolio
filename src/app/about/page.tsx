import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Chapters } from "@/components/sections/about/Chapters";
import { Hero } from "@/components/sections/about/Hero";
import { Now } from "@/components/sections/about/Now";
import { Thread } from "@/components/sections/about/Thread";
import { openGraph } from "@/lib/og/metadata";
import { absolute } from "@/lib/site";
import { breadcrumbs, graph, PERSON_ID, personNode, websiteNode } from "@/lib/structured-data";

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
      <JsonLd
        data={graph(
          websiteNode(),
          personNode(),
          {
            "@type": "ProfilePage",
            "@id": `${absolute("/about")}#profile`,
            url: absolute("/about"),
            name: "About Shreyas Agarwal",
            isPartOf: { "@id": websiteNode()["@id"] },
            mainEntity: { "@id": PERSON_ID },
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        )}
      />
      <Hero />
      <Chapters />
      <Thread />
      <Now />
    </>
  );
}
