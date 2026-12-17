import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { views } from "@/content/world";

/** Closing call-to-action: a dark plate with the city seen from above. */
export function CtaBand({
  title = <>Let&rsquo;s build something intelligent.</>,
  body = "Tell us about the workflow, the documents or the decision you want to improve. We will reply with honest feedback on whether AI is the right fit.",
  primary = { label: "Start a conversation", href: "/contact" },
  secondary,
}: {
  title?: React.ReactNode;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="theme-dark relative isolate overflow-hidden rounded-[3px]">
        <Image src={views.city.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30 mix-blend-luminosity" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/40" />
        <div className="grid gap-10 px-6 py-16 md:px-14 md:py-24 lg:grid-cols-12">
          <h2 className="display text-[clamp(2.4rem,5.6vw,5.4rem)] text-fg lg:col-span-8">{title}</h2>
          <div className="lg:col-span-4 lg:self-end">
            <p className="text-lg leading-relaxed text-muted">{body}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
              {secondary && (
                <ButtonLink href={secondary.href} variant="ghost">
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
