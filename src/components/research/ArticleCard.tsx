import Link from "next/link";
import { formatDate, readingTime, type Article } from "@/content/articles";
import { ArticleCover } from "./ArticleCover";

export function ArticleCard({ article, index }: { article: Article; index?: number }) {
  return (
    <article className="group relative flex h-full flex-col">
      <ArticleCover category={article.category} className="mb-6 aspect-[16/10]" />
      <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.14em] text-dim">
        <span className="text-cyan/90">{article.category}</span>
        {index !== undefined && <span>0{index + 1}</span>}
      </div>
      <h3 className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-fg [font-stretch:106%]">
        <Link href={`/research/${article.slug}`} className="after:absolute after:inset-0">
          {article.title}
        </Link>
      </h3>
      <p className="mt-4 line-clamp-3 leading-relaxed text-muted">{article.description}</p>
      <p className="mt-auto pt-6 text-sm text-dim">
        <time dateTime={article.published}>{formatDate(article.published)}</time> · {readingTime(article)} min read
      </p>
    </article>
  );
}
