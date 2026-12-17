import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { Ecosystem } from "@/components/home/Ecosystem";
import { OpsShowcase } from "@/components/home/OpsShowcase";
import { Divisions } from "@/components/home/Divisions";
import { Process } from "@/components/home/Process";
import { SelectedWork } from "@/components/home/SelectedWork";
import { WhyVyron } from "@/components/home/WhyVyron";
import { EngagementModels } from "@/components/home/EngagementModels";
import { Research } from "@/components/home/Research";
import { ClosingPortal } from "@/components/home/ClosingPortal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.tagline}` },
  description:
    "VYRON is a founder-led AI technology company engineering intelligent software, AI agents, business automation and document intelligence for businesses across industries. See the VYRON Ops demo.",
  alternates: { canonical: "/" },
};

/** Homepage: twelve sections, from the Intelligence Core to the footer. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Ecosystem />
      <OpsShowcase />
      <Divisions />
      <Process />
      <SelectedWork />
      <WhyVyron />
      <EngagementModels />
      <Research />
      <ClosingPortal />
    </>
  );
}
