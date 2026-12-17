import type { Metadata } from "next";
import { IndustryPage, type IndustryPageContent } from "@/components/solutions/IndustryPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI for Startups",
  description:
    "Custom AI development and automation for startups: AI features inside your product, MVPs built for production, lean operations automation and architecture that can scale.",
  path: "/industries/startups",
});

const content: IndustryPageContent = {
  crumb: { name: "Startups", path: "/industries/startups" },
  label: "Industries · Startups",
  title: (
    <>
      Ship AI that works <span className="silver">beyond the demo.</span>
    </>
  ),
  intro:
    "Startups need leverage. AI can take on operations work for a small team, and it can become part of the product itself. The hard part is building it so it can be trusted, secured, measured and maintained once real users depend on it.",
  workflowLabel: "Prototype to production · example path",
  workflow: [
    { label: "Define", detail: "One user, one outcome" },
    { label: "Prototype", detail: "Test on real data" },
    { label: "Evaluate", detail: "Quality and cost checks" },
    { label: "Harden", detail: "Auth, limits, logging" },
    { label: "Launch", detail: "Deploy and monitor" },
  ],
  challenges: [
    { title: "Demos that do not survive users", body: "A prototype built in a weekend works on clean examples and fails on real, messy input." },
    { title: "Unpredictable AI costs", body: "Without usage limits and monitoring, model spend grows with every user and every retry." },
    { title: "No way to measure quality", body: "Without an evaluation set, nobody knows whether a prompt or model change made things better or worse." },
    { title: "Founders doing operations", body: "Inbox, data entry and reporting take time that should go to customers and product." },
  ],
  applications: [
    {
      title: "AI features inside your product",
      body: "Document Q&A, smart search, summarisation or extraction added to your product with evaluation, usage limits and clear failure behaviour.",
      icon: "code",
      link: { label: "Custom AI development", href: "/solutions/custom-ai-development" },
    },
    {
      title: "A focused MVP",
      body: "A first version of an AI product scoped to one user and one outcome, on an architecture that does not need to be thrown away later.",
      icon: "launch",
      link: { label: "Custom AI development", href: "/solutions/custom-ai-development" },
    },
    {
      title: "Lean operations",
      body: "Inbox triage, lead intake, data entry and weekly reporting automated early, so a small team stays focused.",
      icon: "automation",
      link: { label: "AI automation", href: "/solutions/ai-automation" },
    },
    {
      title: "Research and discovery agents",
      body: "Agents that compile market and customer research into briefs with sources, ready for the team to review.",
      icon: "agent",
      link: { label: "AI agents", href: "/solutions/ai-agents" },
    },
  ],
  faq: [
    { q: "We are pre-revenue. Can we start small?", a: "Yes. A short, fixed-scope piece of work such as an architecture review or a single feature is often the best first step. Scope and cost are agreed in writing before any work starts." },
    { q: "Will we own the code?", a: "Ownership is set out in the contract. The default proposal transfers project-specific code to the client on payment." },
    { q: "Can you work with our existing team?", a: "Yes. We can build alongside your engineers, review architecture, or deliver a component your team then maintains." },
  ],
  cta: {
    title: (
      <>
        Turn your AI idea into <span className="silver">a product you can trust.</span>
      </>
    ),
    body: "Tell us what you are building and where AI fits. You will get an honest view of the simplest version worth shipping.",
  },
};

export default function StartupsPage() {
  return <IndustryPage c={content} />;
}
