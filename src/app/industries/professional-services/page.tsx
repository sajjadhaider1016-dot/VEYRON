import type { Metadata } from "next";
import { IndustryPage, type IndustryPageContent } from "@/components/solutions/IndustryPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI for Professional Services",
  description:
    "AI for professional services firms, digital agencies and operations teams: client intake, document search with citations, automated reporting, research agents and approval workflows.",
  path: "/industries/professional-services",
});

const content: IndustryPageContent = {
  crumb: { name: "Business operations", path: "/industries/professional-services" },
  label: "Industries · Professional services, agencies & operations",
  title: (
    <>
      Less manual processing. <span className="silver">More informed decisions.</span>
    </>
  ),
  intro:
    "Consultancies, accounting and advisory firms, digital agencies and operations teams share a common problem: skilled people spend too much time moving information between inboxes, documents and systems. We build automation and agents that take on that work, with review where it matters.",
  workflowLabel: "Inbox to report · example workflow",
  workflow: [
    { label: "Intake", detail: "Emails, forms, uploads" },
    { label: "Classify", detail: "Type, urgency, owner" },
    { label: "Extract", detail: "Fields into records" },
    { label: "Approve", detail: "People confirm actions" },
    { label: "Report", detail: "Scheduled summaries" },
  ],
  challenges: [
    { title: "Inbox overload", body: "Requests, documents and updates arrive in shared inboxes with no structure or ownership." },
    { title: "Repetitive reporting", body: "Weekly and monthly reports are assembled by hand from several tools." },
    { title: "Slow preparation", body: "Research, briefs and proposals take hours of gathering before any real thinking starts." },
    { title: "Knowledge in silos", body: "Policies, procedures and past work are hard to find when they are needed." },
  ],
  applications: [
    {
      title: "Professional services: intake and document support",
      body: "Collect client documents, extract key details, and find terms or figures across long files with references for professional review.",
      icon: "briefcase",
      link: { label: "Document intelligence", href: "/solutions/document-intelligence" },
    },
    {
      title: "Digital agencies: briefs, research and reporting",
      body: "Turn briefs and feedback into structured tasks, prepare research briefs with sources, and assemble client reports for sign-off.",
      icon: "agency",
      link: { label: "AI agents", href: "/solutions/ai-agents" },
    },
    {
      title: "Advisory and accounting: recurring client reports",
      body: "Draft monthly or quarterly client reports from structured data, with every figure calculated in code and reviewed before it is sent.",
      icon: "report",
      link: { label: "AI automation", href: "/solutions/ai-automation" },
    },
    {
      title: "Operations: workflows with an audit trail",
      body: "Email and document intake into structured systems, scheduled reports, exception alerts and approval steps with full activity history.",
      icon: "gauge",
      link: { label: "AI automation", href: "/solutions/ai-automation" },
    },
  ],
  faq: [
    { q: "We are a small team. Is this worth it?", a: "Often the best returns come from small teams, because every hour of manual processing saved is a large share of capacity. We start with one workflow and a small, fixed-scope pilot so the value is clear before further investment." },
    { q: "Do you work with enterprise teams?", a: "Yes, with the same approach. Larger organisations usually need more attention on access control, data handling and integration with existing systems, which we cover during discovery." },
    { q: "Can agencies resell or white-label your work?", a: "We are open to partnerships with agencies that want to offer AI capabilities to their clients. Terms are agreed per engagement." },
  ],
  cta: {
    title: (
      <>
        Find the first workflow <span className="silver">worth automating.</span>
      </>
    ),
    body: "Describe a process your team repeats every week. We will tell you honestly whether AI can help and what a first step looks like.",
  },
};

export default function ProfessionalServicesPage() {
  return <IndustryPage c={content} />;
}
