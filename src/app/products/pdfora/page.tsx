import type { Metadata } from "next";
import { ProductDetailPage } from "@/components/products/ProductDetailPage";
import { getProductDetail } from "@/content/product-details";
import { products } from "@/content/products";
import { pageMetadata } from "@/lib/seo";

const product = products.find((p) => p.slug === "pdfora")!;
const detail = getProductDetail("pdfora");

export const metadata: Metadata = pageMetadata({
  title: detail.metaTitle,
  description: detail.metaDescription,
  path: "/products/pdfora",
});

export default function Page() {
  return <ProductDetailPage product={product} detail={detail} />;
}
