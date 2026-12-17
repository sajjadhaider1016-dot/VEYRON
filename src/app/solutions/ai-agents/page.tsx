import type { Metadata } from "next";
import { ServicePage } from "@/components/solutions/ServicePage";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("ai-agents");

export const metadata: Metadata = pageMetadata({
  title: "AI Agent Development",
  description: service.metaDescription,
  path: "/solutions/ai-agents",
});

export default function Page() {
  return <ServicePage service={service} />;
}
