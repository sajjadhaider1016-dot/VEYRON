import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { Marquee } from "@/components/home/Marquee";
import { Capabilities } from "@/components/home/Capabilities";
import { OpsShowcase } from "@/components/home/OpsShowcase";
import { IndustriesEditorial } from "@/components/home/IndustriesEditorial";
import { Engineering } from "@/components/home/Engineering";
import { ResearchRows } from "@/components/home/ResearchRows";
import { ClosingPortal } from "@/components/home/ClosingPortal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.tagline}` },
  description:
    "VYRON engineers intelligent products, autonomous agents and business systems. Explore AI automation, AI agents, document intelligence and the VYRON Ops demo.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Marquee />
      <Capabilities />
      <OpsShowcase />
      <IndustriesEditorial />
      <Engineering />
      <ResearchRows />
      <ClosingPortal />
    </>
  );
}
