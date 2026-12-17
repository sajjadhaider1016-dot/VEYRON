import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Start a project inquiry with VYRON. Tell us about the workflow, documents or decisions you want to improve with AI automation, agents or document intelligence.",
  path: "/contact",
});

const next = [
  { title: "We read your inquiry", body: "Every inquiry is read personally. We aim to reply within two business days." },
  { title: "A short discovery call", body: "30–45 minutes to understand the workflow, data and systems involved, and what success looks like." },
  { title: "An honest recommendation", body: "A written summary of what we would build, the expected effort, and the risks — or a clear note if AI is not the right fit." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        label="Project inquiry"
        title={
          <>
            Let&rsquo;s build something <span className="serif-accent text-cyan">intelligent.</span>
          </>
        }
        intro={<p>Tell us what you want to improve. The more specific the workflow, the more useful our first reply will be.</p>}
      />
      <section className="border-t hairline pb-28 pt-16 md:pt-24">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm publicEmail={site.email} />
          </div>
          <aside className="space-y-12 lg:col-span-5 lg:pl-8">
            <div>
              <p className="eyebrow">What happens next</p>
              <ol className="mt-6 space-y-6">
                {next.map((n, i) => (
                  <li key={n.title} className="flex gap-5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan/50 font-mono text-xs text-cyan">{i + 1}</span>
                    <span>
                      <span className="block font-medium text-fg">{n.title}</span>
                      <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{n.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            {site.email && (
              <div>
                <p className="eyebrow">Email</p>
                <a href={`mailto:${site.email}`} className="mt-3 inline-block text-lg text-fg hover:text-cyan">
                  {site.email}
                </a>
              </div>
            )}
            <div className="rounded-2xl border hairline p-6">
              <p className="eyebrow">Privacy notice</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                We collect only what you enter in this form, use it solely to respond to your inquiry and manage any resulting project
                discussion, and never sell it or use it for marketing lists. Please do not include confidential documents or personal data
                about other people in your message. Read the full{" "}
                <Link href="/privacy" className="text-fg underline underline-offset-4">
                  privacy policy
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
