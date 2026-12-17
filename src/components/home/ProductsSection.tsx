import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowLink } from "@/components/ui/Button";
import { ProductRow } from "@/components/products/ProductRow";
import { getPublishedProducts } from "@/lib/content/queries";

export async function ProductsSection() {
  const products = await getPublishedProducts();
  if (products.length === 0) return null;
  return (
    <section aria-labelledby="products-title" className="on-light section">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow index="07">Products</Eyebrow>
            <h2 id="products-title" className="t-display-l mt-6 max-w-3xl">
              Our own software, <span className="serif-accent">in the open.</span>
            </h2>
          </div>
          <ArrowLink href="/products">All products</ArrowLink>
        </div>
        <p className="mt-6 max-w-2xl text-[0.95rem] leading-relaxed text-graphite-muted">
          Alongside client work, VYRON develops its own products. Each one carries its real status. Nothing here is on sale until it says
          Available.
        </p>
        <div className="mt-14">
          {products.map((p, i) => (
            <ProductRow key={p.slug} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
