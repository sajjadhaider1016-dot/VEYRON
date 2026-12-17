import type { Metadata } from "next";
import { ServicePage } from "@/components/solutions/ServicePage";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("document-intelligence");

export const metadata: Metadata = pageMetadata({
  title: "Document Intelligence",
  description: service.metaDescription,
  path: "/solutions/document-intelligence",
});

export default function Page() {
  return <ServicePage service={service} />;
}
