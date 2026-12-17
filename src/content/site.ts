/**
 * Global site configuration.
 *
 * EDIT HERE: business email, social links and production domain are read from
 * environment variables (see .env.example) so they never need a code change.
 * Social links are listed in `socialLinks` below: add only profiles that exist.
 */

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const site = {
  name: "VYRON",
  legalName: "VYRON",
  tagline: "Intelligence that moves business forward.",
  statement:
    "We engineer intelligent software, AI agents, and automation systems that help businesses operate smarter.",
  description:
    "VYRON is a founder-led AI technology company building intelligent products, autonomous agents, and business automation systems.",
  url: rawUrl.replace(/\/+$/, ""),
  /** Public business email. Empty string means "not configured yet". */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
  locale: "en_US",
  themeColor: "#080b12",
} as const;

export type SocialLink = { label: string; href: string };

/**
 * EDIT HERE: add verified social profiles, e.g.
 * { label: "LinkedIn", href: "https://www.linkedin.com/company/your-page" }
 * Nothing is shown in the footer until at least one link is added.
 */
export const socialLinks: SocialLink[] = [];

export type NavItem = { label: string; href: string; description?: string };

export const primaryNav: NavItem[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/products" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Solutions",
    links: [
      { label: "AI Automation", href: "/solutions/ai-automation" },
      { label: "AI Agents", href: "/solutions/ai-agents" },
      { label: "Document Intelligence", href: "/solutions/document-intelligence" },
      { label: "Custom AI Development", href: "/solutions/custom-ai-development" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "VYRON Ops", href: "/products/vyron-ops" },
      { label: "InsightDocs", href: "/products/insightdocs" },
      { label: "PDFora", href: "/products/pdfora" },
      { label: "All products", href: "/products" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Professional services", href: "/industries/professional-services" },
      { label: "Startups", href: "/industries/startups" },
      { label: "Real estate", href: "/industries/real-estate" },
      { label: "All industries", href: "/industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Research", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
