"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/content/types";
import { cn, formatDate, readingTime } from "@/lib/utils";

/** Editorial index of articles with a client-side category filter. Every article is in the HTML. */
export function ArticleList({ articles }: { articles: Article[] }) {
  const categories = Array.from(new Map(articles.filter((a) => a.category).map((a) => [a.category!.slug, a.category!])).values());
  const [filter, setFilter] = useState<string>("all");
  const shown = filter === "all" ? articles : articles.filter((a) => a.category?.slug === filter);

  return (
    <div>
      {categories.length > 1 ? (
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
          {[{ slug: "all", name: "All topics" }, ...categories].map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={filter === c.slug}
              onClick={() => setFilter(c.slug)}
              className={cn(
                "rounded-full border px-4 py-2 text-[0.875rem] transition-colors",
                filter === c.slug ? "border-graphite bg-graphite text-paper" : "border-graphite/20 text-graphite-muted hover:border-graphite/60 hover:text-graphite",
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      ) : null}
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} articles
      </p>
      <ol className="mt-12">
        {shown.map((a, i) => (
          <li key={a.slug} className="border-t border-graphite/15 last:border-b">
            <Link
              href={`/insights/${a.slug}`}
              className="group grid gap-4 py-10 transition-colors md:grid-cols-12 md:gap-8 focus-visible:outline-offset-4"
            >
              <span className="t-label text-graphite-muted md:col-span-2">{String(i + 1).padStart(2, "0")}</span>
              <span className="md:col-span-7">
                <span className="block text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.03em] transition-colors group-hover:text-signal-600">
                  {a.title}
                </span>
                <span className="mt-4 block max-w-2xl text-[0.98rem] leading-relaxed text-graphite-muted">{a.excerpt}</span>
              </span>
              <span className="flex items-start justify-between gap-4 md:col-span-3 md:flex-col md:items-end md:text-right">
                <span className="t-label text-graphite-muted">
                  {a.category?.name ? <span className="block text-signal-600">{a.category.name}</span> : null}
                  <span className="mt-1 block">
                    {formatDate(a.publishedAt)} · {readingTime(a.body)} min read
                  </span>
                </span>
                <ArrowUpRight aria-hidden="true" className="size-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
