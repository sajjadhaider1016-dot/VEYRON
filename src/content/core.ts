/**
 * Rendered stills of the VYRON Intelligence Core, the 3D sculpture on the homepage.
 * Inner pages use them as hero visuals so the whole site shares one signature object.
 * They are screenshots of the live scene (see README, "Intelligence Core").
 */

export type CoreView = { src: string; width: number; height: number; alt: string };

export const coreViews = {
  hero: { src: "/core/core.jpg", width: 2400, height: 1500, alt: "The VYRON Intelligence Core: a faceted metal sphere inside three machined rings" },
  front: { src: "/core/core-a.jpg", width: 1416, height: 1380, alt: "The VYRON Intelligence Core seen from the front" },
  side: { src: "/core/core-b.jpg", width: 1368, height: 1350, alt: "The VYRON Intelligence Core seen from a low angle" },
  low: { src: "/core/core-low.jpg", width: 2400, height: 1500, alt: "The VYRON Intelligence Core turning in its rings" },
} satisfies Record<string, CoreView>;

export const serviceView: Record<string, CoreView> = {
  "ai-automation": coreViews.front,
  "ai-agents": coreViews.side,
  "document-intelligence": coreViews.front,
  "custom-ai-development": coreViews.side,
};

export const industryView: Record<string, CoreView> = {
  "business-operations": coreViews.front,
  "professional-services": coreViews.side,
  startups: coreViews.front,
  "digital-agencies": coreViews.side,
  "real-estate": coreViews.front,
};

export const productView: Record<string, CoreView> = {
  "vyron-ops": coreViews.front,
  insightdocs: coreViews.side,
  pdfora: coreViews.front,
};
