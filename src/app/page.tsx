import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { Divisions } from "@/components/home/Divisions";
import { Capabilities } from "@/components/home/Capabilities";
import { OpsShowcase } from "@/components/home/OpsShowcase";
import { IndustriesEditorial } from "@/components/home/IndustriesEditorial";
import { Engineering } from "@/components/home/Engineering";
import { SelectedWork } from "@/components/home/SelectedWork";
import { ClosingPortal } from "@/components/home/ClosingPortal";
import { Research } from "@/components/home/Research";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.tagline}` },
  description:
    "VYRON builds AI-powered products, intelligent agents and custom automation systems: AI automation, AI agents, document intelligence and custom AI development, for businesses across industries, plus the VYRON Ops demo.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Capabilities />
      <OpsShowcase />
      <Divisions />
      <IndustriesEditorial />
      <SelectedWork />
      <Engineering />
      <Research />
      <ClosingPortal />
    </>
  );
}
