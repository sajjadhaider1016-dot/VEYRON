import type { Metadata } from "next";
import { photos } from "@/content/media";
import { PageHero } from "@/components/ui/PageHero";
import { ResearchIndex } from "@/components/insights/ResearchIndex";
import { CtaBand } from "@/components/ui/CtaBand";
import { articles, categories } from "@/content/articles";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description:
    "Practical articles on AI automation, AI agents and document intelligence for business: what works, what does not, and how to adopt AI responsibly.",
  path: "/insights",
});

export default function ResearchPage() {
  return (
    <>
      <PageHero
        image={photos.archiveHall}
        index="N/00"
        crumbs={[{ name: "Insights", path: "/insights" }]}
        label="Insights"
        title={
          <>
            Notes on building <span className="silver">useful</span> AI.
          </>
        }
        intro={
          <p>
            Practical, vendor-neutral writing on AI automation, agents and document intelligence. No hype, no invented statistics — just
            what we have learned about making AI work in real businesses.
          </p>
        }
      />
      <section className="border-t hairline pb-28 pt-12">
        <div className="container-x">
          <ResearchIndex articles={articles} categories={categories} />
        </div>
      </section>
      <CtaBand
        title={
          <>
            Have a question we <span className="silver">should write about?</span>
          </>
        }
        body="Send us the problem you are trying to solve. If it is useful to others, we may turn the answer into an article (without naming you)."
        primary={{ label: "Get in touch", href: "/contact" }}
      />
    </>
  );
}
