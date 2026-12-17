import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { Divisions } from "@/components/home/Divisions";
import { Capabilities } from "@/components/home/Capabilities";
import { OpsShowcase } from "@/components/home/OpsShowcase";
import { IndustriesEditorial } from "@/components/home/IndustriesEditorial";
import { Engineering } from "@/components/home/Engineering";
import { ProductsStrip } from "@/components/home/ProductsStrip";
import { SelectedWork } from "@/components/home/SelectedWork";
import { ClosingPortal } from "@/components/home/ClosingPortal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.tagline}` },
  description:
    "VYRON builds AI-powered products, intelligent agents and custom automation systems: AI automation, AI agents, document intelligence and custom AI development, plus the VYRON Ops demo.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Divisions />
      <Capabilities />
      <OpsShowcase />
      <ProductsStrip />
      <IndustriesEditorial />
      <Engineering />
      <SelectedWork />
      <ClosingPortal />
    </>
  );
}
