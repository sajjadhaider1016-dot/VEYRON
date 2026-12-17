import { ArrowLink } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { productStatusLabel, type Product } from "@/content/types";
import { cn } from "@/lib/utils";

const tone = { in_development: "warn", beta: "signal", available: "ok" } as const;

export function ProductStatus({ status }: { status: Product["productStatus"] }) {
  return <StatusBadge tone={tone[status]}>{productStatusLabel[status]}</StatusBadge>;
}

/** Editorial product entry: name and status on the left, description and features on the right. */
export function ProductRow({ product, index, className }: { product: Product; index: number; className?: string }) {
  return (
    <article
      id={product.slug}
      className={cn("grid scroll-mt-28 gap-8 border-t border-current/15 py-12 lg:grid-cols-12 lg:gap-10", className)}
      aria-labelledby={`p-${product.slug}`}
    >
      <div className="lg:col-span-5">
        <p className="t-label opacity-60">
          {String(index + 1).padStart(2, "0")} · {product.category}
        </p>
        <h3 id={`p-${product.slug}`} className="mt-3 text-[clamp(2rem,3.4vw,3rem)] font-medium leading-none tracking-[-0.04em]">
          {product.name}
        </h3>
        <p className="mt-4 max-w-md text-[1.05rem] leading-snug opacity-80">{product.tagline}</p>
        <div className="mt-6">
          <ProductStatus status={product.productStatus} />
        </div>
      </div>
      <div className="lg:col-span-7">
        <p className="text-[1rem] leading-relaxed opacity-80">{product.description}</p>
        <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-[0.92rem] opacity-90">
              <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-signal-500" />
              {f}
            </li>
          ))}
        </ul>
        {product.note ? <p className="mt-6 text-[0.85rem] leading-relaxed opacity-70">{product.note}</p> : null}
        <div className="mt-6 flex flex-wrap gap-6">
          {product.productUrl ? <ArrowLink href={product.productUrl}>Visit {product.name}</ArrowLink> : null}
          {product.ctaHref && product.ctaLabel ? <ArrowLink href={product.ctaHref}>{product.ctaLabel}</ArrowLink> : null}
        </div>
      </div>
    </article>
  );
}
