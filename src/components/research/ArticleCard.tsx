import Link from "next/link";
import { formatDate, readingTime, type Article } from "@/content/articles";

export function ArticleCard({ article, index }: { article: Article; index?: number }) {
  return (
    <article className="group relative flex h-full flex-col border-t border-line-strong pt-6">
      <span aria-hidden className="absolute left-0 top-[-1px] h-px w-0 bg-cyan transition-all duration-700 ease-out-expo group-hover:w-full" />
      <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.14em] text-dim">
        <span className="text-cyan/90">{article.category}</span>
        {index !== undefined && <span>0{index + 1}</span>}
      </div>
      <h3 className="mt-5 text-2xl font-medium leading-snug tracking-tight text-fg">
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
