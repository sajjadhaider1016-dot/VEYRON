import type { Metadata } from "next";
import { ServicePage } from "@/components/solutions/ServicePage";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("custom-ai-development");

export const metadata: Metadata = pageMetadata({
  title: "Custom AI Development",
  description: service.metaDescription,
  path: "/solutions/custom-ai-development",
});

export default function Page() {
  return <ServicePage service={service} />;
}
