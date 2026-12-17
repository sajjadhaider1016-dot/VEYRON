import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How VYRON collects, uses and protects personal information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" href="/privacy" updated="17 December 2026">
      <h2>Who we are</h2>
      <p>
        This website is operated by VYRON ([registered legal name, company number and registered address]). For any privacy question, contact
        us at [privacy contact email].
      </p>

      <h2>What we collect</h2>
      <p>We collect only what you choose to send us and the minimum needed to run the website securely:</p>
      <ul>
        <li>
          <strong>Enquiry details</strong> you enter in the contact form: name, work email, company, website, country, the service you are
          interested in, optional budget and timeline, and your message.
        </li>
        <li>
          <strong>Security data</strong>: a one-way hashed form of your IP address and your browser&apos;s user-agent string, used to prevent
          spam and abuse. We do not store your raw IP address with your enquiry.
        </li>
        <li>
          <strong>Administrator accounts</strong>: email addresses and authentication data for VYRON staff who sign in to manage the website.
        </li>
      </ul>
      <p>
        This website does not use advertising cookies or third-party analytics. Administrators who sign in receive essential authentication
        cookies.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To read and reply to your enquiry and, if you agree to continue, to discuss a project with you.</li>
        <li>To keep a record of our conversations with prospective clients.</li>
        <li>To protect the website against spam, abuse and security incidents.</li>
      </ul>
      <p>We do not sell your information or add you to marketing lists.</p>

      <h2>Legal basis</h2>
      <p>
        Where data protection law such as the UK GDPR or EU GDPR applies, we rely on your consent (given in the contact form) and our legitimate
        interest in responding to business enquiries and keeping the website secure. [Confirm with legal counsel for each market served.]
      </p>

      <h2>Who processes it</h2>
      <p>We use carefully chosen service providers to run the website:</p>
      <ul>
        <li>Supabase, for the database and administrator authentication.</li>
        <li>Resend, to send email notifications about enquiries.</li>
        <li>Vercel, to host the website.</li>
      </ul>
      <p>These providers may process data outside your country. [Add transfer safeguards and data-processing agreements here.]</p>

      <h2>How long we keep it</h2>
      <p>
        Enquiries are kept for up to [24 months] after our last contact, unless we start working together, in which case project records are
        kept for as long as needed for the contract and legal obligations. Security records are kept for a short period.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, delete or export your information, to object to or restrict
        processing, and to withdraw consent at any time. To use any of these rights, email [privacy contact email]. You can also complain to your
        local data protection authority.
      </p>

      <h2>Security</h2>
      <p>
        Enquiries are stored in a database protected by row-level security, so only authorised VYRON administrators can read them. Connections
        are encrypted with HTTPS.
      </p>

      <h2>Changes</h2>
      <p>If we change this policy we will update the date at the top of this page.</p>
    </LegalPage>
  );
}
