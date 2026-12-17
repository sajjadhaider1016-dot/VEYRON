import type { Metadata } from "next";
import { ServicePage } from "@/components/solutions/ServicePage";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("ai-automation");

export const metadata: Metadata = pageMetadata({
  title: "AI Automation Services",
  description: service.metaDescription,
  path: "/solutions/ai-automation",
});

export default function Page() {
  return <ServicePage service={service} />;
}
