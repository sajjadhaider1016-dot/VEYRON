import { publicEnv } from "@/lib/env";

/**
 * Company identity and navigation. Edit here for copy; edit .env for URLs and
 * email addresses. Settings stored in the database (/admin/settings) override
 * the contact email and social links at runtime.
 */
export const company = {
  name: "VYRON",
  positioning: "AI Technology & Software Company",
  statement: "Building intelligent technology for businesses ready to move forward.",
  description:
    "VYRON designs and builds AI-powered software, intelligent automation and digital systems that help businesses work smarter, operate efficiently and scale with confidence.",
  footerBlurb:
    "A founder-led AI technology and software company. We design and build intelligent software, automation and digital systems for growing businesses.",
  markets: ["United States", "United Kingdom", "United Arab Emirates", "Pakistan"],
  url: publicEnv.siteUrl,
  themeColor: "#070a12",
};

export type NavItem = { label: string; href: string; description?: string };

export const primaryNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Services",
    links: [
      { label: "AI Automation", href: "/services/ai-automation" },
      { label: "Custom Software", href: "/services/software-development" },
      { label: "AI Integration", href: "/services/ai-integration" },
      { label: "All services", href: "/services" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Professional services", href: "/industries/professional-services" },
      { label: "Consulting", href: "/industries/consulting" },
      { label: "Agencies", href: "/industries/agencies" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Products", href: "/products" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function absoluteUrl(path = "/"): string {
  return `${publicEnv.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
