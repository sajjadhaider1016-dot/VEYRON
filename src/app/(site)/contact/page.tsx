import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { bookingUrl } from "@/lib/env";
import { getPublicSettings } from "@/lib/content/queries";
import { company } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell VYRON what you're trying to build. Describe the process, the problem and what a good result looks like, and you'll get a considered reply.",
  alternates: { canonical: "/contact" },
};

const next = [
  { title: "We read it properly", body: "Your enquiry is read by the person who would design and build the system, not routed to a sales team." },
  { title: "A short reply with questions", body: "If it looks like a fit, you get a reply with specific questions or a suggested time to talk." },
  { title: "A discovery conversation", body: "We map the current process and agree what success means before anyone talks about price or timelines." },
];

export default async function ContactPage() {
  const settings = await getPublicSettings();
  return (
    <div className="on-light pb-[clamp(5rem,10vw,8rem)] pt-[calc(var(--header-h)+clamp(3rem,6vw,5rem))]">
      <div className="container-x">
        <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
        <div className="mt-12 grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>Contact</Eyebrow>
            <SplitHeading
              as="h1"
              animateOnMount
              className="t-display-l mt-6"
              lines={[{ text: "Tell us what" }, { text: "you're trying" }, { text: "to build.", accent: true }]}
            />
            <p className="t-lead mt-7 max-w-md text-graphite-muted">
              Describe the process, what slows it down and what a good result would look like. Rough notes are fine.
            </p>

            <ol className="mt-12 border-t border-graphite/15">
              {next.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-graphite/15 py-5">
                  <span className="t-label pt-1 text-signal-600">0{i + 1}</span>
                  <span>
                    <span className="block font-medium text-graphite">{s.title}</span>
                    <span className="mt-1 block text-[0.92rem] leading-relaxed text-graphite-muted">{s.body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-10 space-y-4 text-[0.95rem]">
              {bookingUrl ? (
                <p>
                  <span className="t-label block text-graphite-muted">Prefer a call?</span>
                  <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-graphite underline decoration-signal-500 underline-offset-4 hover:text-signal-600">
                    Book a discovery call<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              ) : null}
              {settings.contactEmail ? (
                <p>
                  <span className="t-label block text-graphite-muted">Email</span>
                  <a href={`mailto:${settings.contactEmail}`} className="mt-1 inline-block text-graphite underline decoration-signal-500 underline-offset-4 hover:text-signal-600">
                    {settings.contactEmail}
                  </a>
                </p>
              ) : null}
              <p className="text-graphite-muted">
                Working with businesses in the {company.markets.slice(0, -1).join(", ")}, {company.markets.at(-1)} and elsewhere, remotely.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-graphite/10 bg-paper-2 p-6 sm:p-10">
              <ContactForm bookingUrl={bookingUrl} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
