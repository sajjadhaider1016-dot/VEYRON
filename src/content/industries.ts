import type { IconName } from "@/components/ui/Icon";

export type Industry = {
  key: string;
  name: string;
  icon: IconName;
  summary: string;
  applications: string[];
  /** One-line problem and solution, used on the homepage and the industries overview. */
  problem: string;
  solution: string;
  href: string | null;
};

/** Industries shown on the homepage and the /industries overview. */
export const industries: Industry[] = [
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
    problem:
      "Processes depend on shared inboxes, manual hand-offs and reports built by hand, with no clear audit trail.",
    solution:
      "Email and document intake into structured systems, approval steps and scheduled reporting with full activity history.",
    href: "/industries/professional-services",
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
    problem:
      "Experts spend hours on intake, document review and report assembly around the work clients actually pay for.",
    solution:
      "Structured client intake, document search with citations and recurring reports drafted from data, all reviewed by a professional.",
    href: "/industries/professional-services",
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
    problem:
      "Small teams need leverage, and AI features built as quick demos are hard to trust, secure and maintain.",
    solution:
      "Lean automation for day-to-day operations and production-grade AI features on an architecture that can grow.",
    href: "/industries/startups",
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
    problem:
      "Briefs, feedback, research and reporting across many clients pull senior people into assembly work.",
    solution:
      "Agents that prepare briefs and research with sources, and automations that assemble client reports for sign-off.",
    href: "/industries/professional-services",
  },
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
    problem:
      "Deal information arrives as emails, PDFs and spreadsheets in every format, and analysts re-type it before they can compare anything.",
    solution:
      "Extract listing and financial details with their sources, calculate NOI and cap rate in code, and prepare deal summaries for review.",
    href: "/industries/real-estate",
  },
];
