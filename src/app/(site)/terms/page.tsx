import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms that apply when you use the VYRON website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" href="/terms" updated="17 December 2026">
      <h2>About these terms</h2>
      <p>
        These terms apply to your use of this website, operated by VYRON ([registered legal name and address]). They do not cover project work,
        which is always agreed in a separate written contract.
      </p>

      <h2>Using the website</h2>
      <ul>
        <li>You may browse the website and share links to it.</li>
        <li>You must not attempt to disrupt the website, gain unauthorised access to any part of it, or use it to send spam.</li>
        <li>Do not send confidential or sensitive personal information through the contact form.</li>
      </ul>

      <h2>Content and demonstrations</h2>
      <p>
        Articles and descriptions on this website are general information, not professional advice. Interactive demonstrations use sample data
        and simple rules that run in your browser; they illustrate an approach and are not the production software.
      </p>
      <p>
        Product statuses (In development, Beta, Available) describe the current state of each product. Nothing marked In development or Beta is
        offered for sale through this website.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The VYRON name, logo, website design and written content belong to VYRON unless stated otherwise. Third-party materials are used under
        their licences, listed in the project&apos;s asset records.
      </p>

      <h2>External links</h2>
      <p>Links to other websites are provided for convenience. We are not responsible for their content or availability.</p>

      <h2>Liability</h2>
      <p>
        The website is provided as it is. To the extent permitted by law, VYRON is not liable for losses arising from use of the website.
        Nothing in these terms limits liability that cannot be limited by law. [Confirm wording with legal counsel.]
      </p>

      <h2>Privacy</h2>
      <p>
        How we handle personal information is described in our <Link href="/privacy">privacy policy</Link>.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of [jurisdiction].</p>
    </LegalPage>
  );
}
