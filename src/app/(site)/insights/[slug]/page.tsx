import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Markdown } from "@/components/ui/Markdown";
import { JsonLd } from "@/components/ui/JsonLd";
import { FinalCta } from "@/components/home/FinalCta";
import { getArticle, getPublishedArticles, getRelatedArticles } from "@/lib/content/queries";
import { articleJsonLd } from "@/lib/seo/jsonld";
import { formatDate, readingTime } from "@/lib/utils";

export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  // Cache Components needs at least one param to validate the route at build time.
  return articles.length ? articles.map((a) => ({ slug: a.slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) return { title: "Article not found", robots: { index: false } };
  const title = a.seoTitle || a.title;
  const description = a.seoDescription || a.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/insights/${a.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/insights/${a.slug}`,
      publishedTime: a.publishedAt ?? undefined,
      modifiedTime: a.updatedAt ?? undefined,
      tags: a.tags.map((t) => t.name),
      ...(a.coverImage ? { images: [{ url: a.coverImage.src, alt: a.coverImage.alt }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/**
 * Detail pages are fully static. Unknown slugs wait for the complete render instead of
 * a streamed fallback shell, so they return a real 404 status rather than a soft 404.
 */
export const ensureStatic = "navigation";

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  const related = await getRelatedArticles(article, 2);
  const minutes = readingTime(article.body);

  return (
    <>
      <JsonLd data={articleJsonLd(article)} />
      <article className="on-light pb-[clamp(5rem,10vw,8rem)] pt-[calc(var(--header-h)+clamp(3rem,6vw,5rem))]">
        <div className="container-x">
          <Breadcrumbs
            items={[
              { label: "Insights", href: "/insights" },
              { label: article.title, href: `/insights/${article.slug}` },
            ]}
          />
          <header className="mt-12 max-w-4xl">
            <p className="t-label text-signal-600">{article.category?.name ?? "Insight"}</p>
            <h1 className="t-display-l mt-5">{article.title}</h1>
            <p className="t-lead mt-7 max-w-2xl text-graphite-muted">{article.excerpt}</p>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-graphite/15 pt-5 text-[0.9rem]">
              <div>
                <dt className="t-label text-graphite-muted">By</dt>
                <dd className="mt-1">{article.author}</dd>
              </div>
              {article.publishedAt ? (
                <div>
                  <dt className="t-label text-graphite-muted">Published</dt>
                  <dd className="mt-1">
                    <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, { dateStyle: "long" })}</time>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="t-label text-graphite-muted">Reading time</dt>
                <dd className="mt-1">{minutes} minutes</dd>
              </div>
            </dl>
          </header>
          <div className="mt-16 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 lg:col-start-1">
              <Markdown source={article.body} />
            </div>
            <aside className="lg:col-span-3 lg:col-start-10" aria-label="Article details">
              <div className="lg:sticky lg:top-28">
                {article.tags.length ? (
                  <>
                    <p className="t-label text-graphite-muted">Tags</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {article.tags.map((t) => (
                        <li key={t.slug} className="rounded-full border border-graphite/15 px-3 py-1 text-[0.8rem] text-graphite-muted">
                          {t.name}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
                <p className="mt-10 text-[0.92rem] leading-relaxed text-graphite-muted">
                  Working on something like this?{" "}
                  <Link href="/contact" className="text-graphite underline decoration-signal-500 underline-offset-4 hover:text-signal-600">
                    Tell us what you&apos;re trying to build.
                  </Link>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </article>
      {related.length ? (
        <section aria-labelledby="related-title" className="on-light border-t border-graphite/10 py-[clamp(4rem,8vw,6rem)]">
          <div className="container-x">
            <h2 id="related-title" className="t-h3">
              Keep reading
            </h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/insights/${r.slug}`} className="group block border-t border-graphite/15 pt-6">
                    <span className="t-label text-signal-600">{r.category?.name ?? "Insight"}</span>
                    <span className="mt-3 block text-[1.5rem] font-medium leading-tight tracking-[-0.03em] group-hover:text-signal-600">{r.title}</span>
                    <span className="mt-3 block text-[0.95rem] leading-relaxed text-graphite-muted">{r.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <FinalCta />
    </>
  );
}
