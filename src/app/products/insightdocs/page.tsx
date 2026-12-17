import type { Metadata } from "next";
import { ProductDetailPage } from "@/components/products/ProductDetailPage";
import { getProductDetail } from "@/content/product-details";
import { products } from "@/content/products";
import { pageMetadata } from "@/lib/seo";

const product = products.find((p) => p.slug === "insightdocs")!;
const detail = getProductDetail("insightdocs");

export const metadata: Metadata = pageMetadata({
  title: detail.metaTitle,
  description: detail.metaDescription,
  path: "/products/insightdocs",
});

export default function Page() {
  return <ProductDetailPage product={product} detail={detail} />;
}
