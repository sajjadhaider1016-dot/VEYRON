import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How VYRON collects, uses and protects information submitted through this website, including project inquiries and the VYRON Ops demo.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const contact = site.email ? (
    <a href={`mailto:${site.email}`}>{site.email}</a>
  ) : (
    <Link href="/contact">our contact form</Link>
  );
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      updated="December 17, 2026"
      intro="We collect as little information as possible, use it only for the purpose you gave it to us, and never sell it."
    >
      <h2 id="who">Who we are</h2>
      <p>
        This website is operated by VYRON (“we”, “us”), a founder-led AI technology company. For any privacy question or request, contact
        us via {contact}.
      </p>

      <h2 id="collect">What we collect</h2>
      <h3>Project inquiries</h3>
      <p>
        When you submit the contact form, we collect the details you enter: your name, work email, company, the service you are interested
        in and your message, plus anything optional you choose to add: website, industry, a budget range, your preferred contact
        method, a phone number (only if you choose phone contact), a discovery-call request with your availability, and a summary from
        the pricing estimator. We also record the date and time of submission and a reference number.
      </p>
      <h3>VYRON Ops demo</h3>
      <p>
        The demo runs on fictional sample data. If you use “Paste your own text”, the text is sent to our server, processed in memory by a
        rule-based extractor and returned to your browser. It is not stored or logged. Please do not paste confidential information or
        personal data about other people.
      </p>
      <h3>Technical data</h3>
      <p>
        Like most websites, our hosting provider processes technical data such as IP addresses and request logs to deliver the site and
        protect it from abuse. We use IP addresses temporarily, in memory, to rate-limit form submissions. We do not use advertising
        cookies or third-party analytics trackers on this website. Visitors receive no cookies; a single session cookie is used only by
        the site owner to sign in to a private administration area.
      </p>

      <h2 id="use">How we use it</h2>
      <ul>
        <li>To read and respond to your inquiry, and to manage any resulting project discussion.</li>
        <li>To protect the website against spam and abuse.</li>
        <li>To meet legal obligations where they apply.</li>
      </ul>
      <p>We do not sell your information, use it to build marketing lists, or use it to train AI models.</p>

      <h2 id="share">Who we share it with</h2>
      <p>
        Inquiry data is stored with the infrastructure providers we use to run this website, such as our hosting, database and email
        delivery providers, only as needed to provide the service. These providers process data on our behalf. We do not share it with
        anyone else unless required by law.
      </p>

      <h2 id="retention">How long we keep it</h2>
      <p>
        We keep inquiry data for as long as needed to respond and to manage any resulting relationship, and delete inquiries that do not lead
        to a project within 24 months, unless you ask us to delete them sooner.
      </p>

      <h2 id="rights">Your choices and rights</h2>
      <p>
        You can ask us to access, correct or delete the information you submitted, or to stop processing it. Depending on where you live, you
        may have additional rights under local data-protection law. Contact us via {contact} and we will respond as quickly as we can.
      </p>

      <h2 id="security">Security</h2>
      <p>
        We use encrypted connections (HTTPS), keep credentials out of the website code, limit access to inquiry data, and apply input
        validation and rate limiting. No system is perfectly secure, but we work to protect the information you share with us.
      </p>

      <h2 id="changes">Changes</h2>
      <p>We may update this policy as the website and our services evolve. The date at the top shows when it last changed.</p>
    </LegalPage>
  );
}
