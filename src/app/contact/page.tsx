import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { coreViews } from "@/content/core";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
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
    <section className="relative isolate overflow-hidden pb-28 pt-28 md:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem] overflow-hidden">
        <Image src={coreViews.low.src} alt="" fill priority sizes="100vw" className="object-cover object-right opacity-40" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,11,18,0.95),rgba(8,11,18,0.7)_50%,rgba(8,11,18,0.85))]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink to-transparent" />
      </div>
      <div className="container-x">
        <div className="flex items-center justify-between gap-6 border-b hairline pb-5">
          <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
          <p className="label hidden text-dim md:block">Project inquiry</p>
        </div>
        <div className="mt-14 grid gap-16 md:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="label text-cyan">Project inquiry</p>
              <h1 className="display mt-6 text-[clamp(2.8rem,6vw,5.8rem)] text-fg">
                Let&rsquo;s build something <span className="silver">intelligent.</span>
              </h1>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
                Tell us what you want to improve. The more specific the workflow, the more useful our first reply will be.
              </p>
              <ol className="mt-14 border-t hairline">
                {next.map((n, i) => (
                  <li key={n.title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b hairline py-5">
                    <span className="font-mono text-xs text-cyan">0{i + 1}</span>
                    <span>
                      <span className="block font-display font-normal tracking-[-0.03em] text-fg">{n.title}</span>
                      <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{n.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
              {site.email && (
                <p className="mt-8">
                  <span className="label block text-dim">Email</span>
                  <a href={`mailto:${site.email}`} className="mt-2 inline-block text-lg text-fg hover:text-cyan">
                    {site.email}
                  </a>
                </p>
              )}
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="ticks border hairline bg-ink-2/60 p-6 backdrop-blur-sm md:p-10">
              <ContactForm publicEmail={site.email} />
            </div>
            <div className="mt-8 border-l border-cyan/40 pl-5">
              <p className="label text-dim">Privacy notice</p>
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
          </div>
        </div>
      </div>
    </section>
  );
}
