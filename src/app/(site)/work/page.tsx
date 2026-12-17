import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/home/FinalCta";
import { WorkGrid } from "@/components/work/WorkGrid";
import { getPublishedProjects } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Work",
  description: "Products, research and experiments built by VYRON's founder: document intelligence, forecasting, PDF workflows and AI agents. Each project is labelled by what it is.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const projects = await getPublishedProjects();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Work", href: "/work" }]}
        eyebrow="Work"
        size="xl"
        lines={[{ text: "Built, tested," }, { text: "and labelled", accent: false }, { text: "honestly.", accent: true }]}
        lead="VYRON is a new company. Everything here is the founder's own work: internal products, research and experiments. Each project says exactly what it is, and client work will only be shown with the client's permission."
      />
      <section aria-label="Projects" className="bg-ink-900 pb-[clamp(5rem,10vw,9rem)]">
        <div className="container-x">
          {projects.length ? (
            <WorkGrid projects={projects} />
          ) : (
            <p className="rounded-xl border border-white/10 p-10 text-center text-fg-muted">Projects will be published here soon.</p>
          )}
        </div>
      </section>
      <FinalCta title="Your project could be the first case study." accent="Let's talk." />
    </>
  );
}
