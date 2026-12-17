import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { Capabilities } from "@/components/home/Capabilities";
import { DemoSection } from "@/components/home/DemoSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Process } from "@/components/home/Process";
import { ProductsSection } from "@/components/home/ProductsSection";
import { FinalCta } from "@/components/home/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = {
  title: { absolute: "VYRON | AI Technology & Software Company" },
  description:
    "VYRON designs and builds AI-powered software, intelligent automation and digital systems for professional services firms, consultancies and agencies.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <Hero />
      <Introduction />
      <Capabilities />
      <DemoSection />
      <IndustriesSection />
      <SelectedWork />
      <Process />
      <ProductsSection />
      <FinalCta />
    </>
  );
}
