import type { IconName } from "@/components/ui/Icon";

export type Industry = {
  key: string;
  name: string;
  icon: IconName;
  summary: string;
  applications: string[];
  href: string | null;
};

/** Industries shown on the homepage and the /industries overview. */
export const industries: Industry[] = [
  {
    key: "real-estate",
    name: "Real estate",
    icon: "building",
    summary:
      "Listings, offering memoranda, rent rolls and broker emails arrive in every format. AI can turn them into comparable records and first-pass investment figures.",
    applications: [
      "Extract listing details and financials from emails and PDFs",
      "Calculate NOI, cap rate and cash flow with stated assumptions",
      "Prepare consistent deal summaries for review",
      "Track inquiries and follow-ups",
    ],
    href: "/industries/real-estate",
  },
  {
    key: "professional-services",
    name: "Professional services",
    icon: "briefcase",
    summary:
      "Consultancies, accounting and advisory firms spend significant time on intake, document review and reporting around the actual expert work.",
    applications: [
      "Client intake and document collection",
      "Finding terms and figures across long documents",
      "Drafting recurring client reports from structured data",
      "Internal knowledge search with sources",
    ],
    href: "/industries/business",
  },
  {
    key: "digital-agencies",
    name: "Digital agencies",
    icon: "agency",
    summary:
      "Agencies juggle briefs, feedback, reporting and research across many clients. Agents and automations can handle the preparation and assembly.",
    applications: [
      "Turning client briefs and feedback into structured tasks",
      "Automated performance reports with human sign-off",
      "Research briefs on markets and competitors",
      "Delivering AI features to their own clients with a technical partner",
    ],
    href: "/industries/business",
  },
  {
    key: "startups",
    name: "Startups",
    icon: "launch",
    summary:
      "Small teams need leverage. Practical AI can take on operations work early, and AI features can become part of the product itself.",
    applications: [
      "Lean operations: inbox triage, reporting, data entry",
      "Prototyping AI features inside an existing product",
      "Research agents for market and customer discovery",
      "Architecture that can grow from prototype to production",
    ],
    href: "/industries/business",
  },
  {
    key: "business-operations",
    name: "Business operations",
    icon: "gauge",
    summary:
      "Operations managers own the processes everyone else depends on. Reliable automation with audit trails reduces manual work without losing control.",
    applications: [
      "Email and document intake into structured systems",
      "Scheduled reporting and exception alerts",
      "Approval workflows with clear activity history",
      "Process documentation assistants for staff",
    ],
    href: "/industries/business",
  },
];
