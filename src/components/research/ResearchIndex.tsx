"use client";

import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/research/ArticleCard";
import type { Article, ArticleCategory } from "@/content/articles/types";

/** Client-side category filter + full-text search over titles, descriptions, tags and body. */
export function ResearchIndex({ articles, categories }: { articles: Article[]; categories: ArticleCategory[] }) {
  const [category, setCategory] = useState<ArticleCategory | "All">("All");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== "All" && a.category !== category) return false;
      if (!q) return true;
      return [a.title, a.description, a.tags.join(" "), a.body].some((t) => t.toLowerCase().includes(q));
    });
  }, [articles, category, query]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-b hairline pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {(["All", ...categories] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                category === c ? "border-cyan bg-cyan/10 text-fg" : "border-line-strong text-muted hover:text-fg"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-80">
          <label htmlFor="research-search" className="sr-only">
            Search articles
          </label>
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-dim" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M10.5 17a6.5 6.5 0 100-13 6.5 6.5 0 000 13zM15.5 15.5L20 20" />
          </svg>
          <input
            id="research-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles"
            className="h-11 w-full rounded-full border border-line-strong bg-ink/60 pl-11 pr-4 text-sm text-fg placeholder:text-dim focus:border-cyan focus:outline-none"
          />
        </div>
      </div>
      <p className="mt-6 text-sm text-dim" aria-live="polite">
        {results.length} {results.length === 1 ? "article" : "articles"}
        {category !== "All" ? ` in ${category}` : ""}
        {query.trim() ? ` matching “${query.trim()}”` : ""}
      </p>
      {results.length ? (
        <div className="mt-10 grid gap-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {results.map((a, i) => (
            <ArticleCard key={a.slug} article={a} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border hairline p-10 text-center text-muted">
          No articles match your search.{" "}
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="text-fg underline underline-offset-4"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
