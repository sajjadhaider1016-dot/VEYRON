import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArticleCover } from "@/components/insights/ArticleCover";
import { ArticleCard } from "@/components/insights/ArticleCard";
import { CtaBand } from "@/components/ui/CtaBand";
import { articles, formatDate, getArticle, headings, readingTime, relatedArticles } from "@/content/articles";
import { absoluteUrl, site } from "@/content/site";
import { Markdown } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Article not found", robots: { index: false } };
  return pageMetadata({
    title: a.title,
    description: a.description,
    path: `/insights/${a.slug}`,
    type: "article",
    publishedTime: a.published,
    modifiedTime: a.updated,
    tags: a.tags,
  });
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const toc = headings(article);
  const related = relatedArticles(article, 2);
  const url = absoluteUrl(`/insights/${article.slug}`);

  return (
    <>
      <article>
        <header className="relative overflow-hidden pb-14 pt-28 md:pt-32">
          <div aria-hidden className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
          <div className="container-x relative">
            <Breadcrumbs
              items={[
                { name: "Insights", path: "/insights" },
                { name: article.title, path: `/insights/${article.slug}` },
              ]}
            />
            <ArticleCover category={article.category} className="mt-10 hidden aspect-[21/6] md:block" />
            <div className="mt-12 max-w-4xl">
              <p className="label text-cyan">{article.category}</p>
              <h1 className="display mt-6 text-[clamp(2.2rem,5vw,4.4rem)] text-fg">{article.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{article.description}</p>
              <p className="mt-8 flex flex-wrap gap-x-4 gap-y-1 text-sm text-dim">
                <span>By {site.name}</span>
                <span aria-hidden>·</span>
                <time dateTime={article.published}>{formatDate(article.published)}</time>
                <span aria-hidden>·</span>
                <span>{readingTime(article)} min read</span>
              </p>
            </div>
          </div>
        </header>

        <div className="border-t hairline">
          <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
            <aside className="lg:col-span-3">
              <nav aria-label="On this page" className="lg:sticky lg:top-28">
                <p className="label mb-4 text-dim">On this page</p>
                <ol className="space-y-2.5 border-l hairline text-sm">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="-ml-px block border-l border-transparent pl-4 text-muted hover:border-cyan hover:text-fg">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
                <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tags">
                  {article.tags.map((t) => (
                    <li key={t} className="border hairline px-3 py-1 text-xs text-dim">
                      {t}
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
            <div className="prose-vyron max-w-[44rem] lg:col-span-8 lg:col-start-5">
              <Markdown source={article.body} />
              <hr className="!mt-16 border-line" />
              <p className="text-sm text-dim">
                Written by the {site.name} team. This article is general information, not professional advice. Questions or corrections?{" "}
                <Link href="/contact">Contact us</Link>.
              </p>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t hairline py-20 md:py-28" aria-labelledby="related-title">
          <div className="container-x">
            <h2 id="related-title" className="display text-[clamp(2rem,4vw,3.4rem)] text-fg">
              Related articles
            </h2>
            <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-8">
              {related.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          datePublished: article.published,
          dateModified: article.updated,
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          url,
          image: absoluteUrl("/opengraph-image"),
          keywords: article.tags.join(", "),
          articleSection: article.category,
          wordCount: article.body.trim().split(/\s+/).length,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: absoluteUrl("/brand/vyron-mark-app.svg") } },
        }}
      />
    </>
  );
}
