import type { Metadata } from "next";
import { AiSection, DeliveredSection } from "@/components/sections/work/Cards";
import { Cases } from "@/components/sections/work/Cases";
import { CustomerStory } from "@/components/sections/work/CustomerStory";
import { Hero } from "@/components/sections/work/Hero";
import { OriginAndLabs } from "@/components/sections/work/OriginAndLabs";
import { Register } from "@/components/sections/work/Register";
import { TransitIntelligence } from "@/components/sections/work/TransitIntelligence";
import { Zugvogel } from "@/components/sections/work/Zugvogel";
import { openGraph } from "@/lib/og/metadata";

export const metadata: Metadata = {
  alternates: { canonical: "/works" },
  title: "Works: pipelines, engines and agents",
  description:
    "Pipelines, engines and agents in production, one published customer story, and the research underneath.",
  openGraph: openGraph({
    url: "/works",
    title: "Works: pipelines, engines and agents | Shreyas Agarwal",
    description:
      "What I’ve built, filed by the problem it solved: data pipelines, a browser-native analytics engine, versioned quantities, and agents with a person at the gate.",
  }),
};

export default function WorksPage() {
  return (
    <>
      <Hero />
      <Register />
      <Cases />
      <TransitIntelligence />
      <Zugvogel />
      <AiSection />
      <DeliveredSection />
      <CustomerStory />
      <OriginAndLabs />
    </>
  );
}
