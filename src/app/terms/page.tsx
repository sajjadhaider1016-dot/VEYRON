import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms for using the VYRON website, research content and the VYRON Ops interactive demonstration.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      path="/terms"
      updated="December 17, 2026"
      intro="These terms cover your use of this website, its content and the VYRON Ops demonstration. Client projects are governed by separate written agreements."
    >
      <h2 id="use">Using this website</h2>
      <p>
        You may browse this website and use its demonstration for lawful purposes. Please do not attempt to disrupt the site, bypass its
        security or rate limits, submit automated or abusive requests, or upload content you do not have the right to share.
      </p>

      <h2 id="demo">The VYRON Ops demonstration</h2>
      <p>
        The VYRON Ops demo is provided for illustration. It uses fictional sample data and deterministic, rule-based processing; no AI model
        is connected. Its calculations follow standard formulas with stated assumptions, but results depend on the inputs and assumptions
        provided.
      </p>
      <p>
        <strong>
          Nothing produced by the demo or published on this website is financial, investment, legal, tax or other professional advice.
        </strong>{" "}
        Verify all figures against source documents and consult qualified professionals before making decisions.
      </p>

      <h2 id="content">Content and intellectual property</h2>
      <p>
        The VYRON name, logo, design, text and code on this website belong to VYRON unless stated otherwise. You may quote short passages
        from our articles with attribution and a link. Please do not copy the website, its design or branding.
      </p>

      <h2 id="products">Products and availability</h2>
      <p>
        Products marked “In development” or “Coming soon” are not yet available. Descriptions of planned features show our intentions and may
        change. Services are provided under individual written agreements that set out scope, fees and responsibilities.
      </p>

      <h2 id="warranty">No warranty</h2>
      <p>
        The website and demonstration are provided “as is”, without warranties of any kind. To the extent permitted by law, VYRON is not
        liable for any loss arising from use of the website, its content or the demonstration.
      </p>

      <h2 id="links">External links</h2>
      <p>Where we link to other websites, we are not responsible for their content or practices.</p>

      <h2 id="changes">Changes and contact</h2>
      <p>
        We may update these terms from time to time. Continued use of the website means you accept the current version. Questions? Use{" "}
        <Link href="/contact">our contact page</Link>.
      </p>
    </LegalPage>
  );
}
