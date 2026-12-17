import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ArticleList } from "@/components/insights/ArticleList";
import { FinalCta } from "@/components/home/FinalCta";
import { getPublishedArticles } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical writing on AI automation, AI agents and document intelligence for professional services, consulting firms and agencies.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const articles = await getPublishedArticles();
  return (
    <>
      <PageHero
        tone="light"
        crumbs={[{ label: "Insights", href: "/insights" }]}
        eyebrow="Insights"
        size="xl"
        lines={[{ text: "Notes from" }, { text: "the build.", accent: true }]}
        lead="Plain-language writing on where AI is useful in real operations, where it is not, and how to introduce it without losing control."
      />
      <section aria-label="Articles" className="on-light pb-[clamp(5rem,10vw,9rem)]">
        <div className="container-x">
          {articles.length ? (
            <ArticleList articles={articles} />
          ) : (
            <p className="border-t border-graphite/15 py-16 text-graphite-muted">No articles are published yet.</p>
          )}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
