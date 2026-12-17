/**
 * Rendered views of the VYRON world: still frames of the same real-time scene that runs
 * on the homepage. Inner pages use them as headers so the whole site reads as one place.
 * They are screenshots of the live scene at each chapter of the scroll journey (see README).
 */

export type View = { src: string; width: number; height: number; alt: string; district: string };

const W = 2400;
const H = 1500;

export const views = {
  overview: { src: "/world/overview.jpg", width: W, height: H, alt: "Aerial view of the VYRON world, a pale architectural city with four districts", district: "Overview" },
  agents: { src: "/world/agents.jpg", width: W, height: H, alt: "The agents district: small cobalt agents travel along arcs around a dark pylon", district: "AI Agents" },
  automation: { src: "/world/automation.jpg", width: W, height: H, alt: "The automation district: work packets travel along an elevated rail loop", district: "AI Automation" },
  documents: { src: "/world/documents.jpg", width: W, height: H, alt: "The documents district: stacks of pages fan open under a scanning ring", district: "Document Intelligence" },
  custom: { src: "/world/custom.jpg", width: W, height: H, alt: "The custom AI district: a cobalt core inside an open space frame", district: "Custom AI" },
  city: { src: "/world/city.jpg", width: W, height: H, alt: "High view over the whole VYRON city at the end of the journey", district: "The city" },
} satisfies Record<string, View>;

/** View used for each service across the site. */
export const serviceView: Record<string, View> = {
  "ai-automation": views.automation,
  "ai-agents": views.agents,
  "document-intelligence": views.documents,
  "custom-ai-development": views.custom,
};

/** View used for each industry across the site. */
export const industryView: Record<string, View> = {
  "business-operations": views.automation,
  "professional-services": views.documents,
  startups: views.custom,
  "digital-agencies": views.agents,
  "real-estate": views.city,
};

/** View used for each product page. */
export const productView: Record<string, View> = {
  "vyron-ops": views.automation,
  insightdocs: views.documents,
  pdfora: views.documents,
};
