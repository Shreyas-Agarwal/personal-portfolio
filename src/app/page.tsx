import type { Metadata } from "next";
import { Hero } from "@/components/sections/home/Hero";
import { Networks } from "@/components/sections/home/Networks";
import { Pipeline } from "@/components/sections/home/Pipeline";
import { Stats } from "@/components/sections/home/Stats";
import { Tiles } from "@/components/sections/home/Tiles";
import { WorkRegister } from "@/components/sections/home/WorkRegister";
import { WritingTeaser } from "@/components/sections/home/WritingTeaser";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Home",
  description:
    "Product and Data Engineer building decision engines, automation pipelines, and platforms that keep operating under real-world constraints.",
  openGraph: {
    title: "Home | Shreyas Agarwal",
    description:
      "Decision engines, data pipelines, AEC platforms. Case studies, simulations, and research.",
  },
};

export default function Home() {
  return (
    <>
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
