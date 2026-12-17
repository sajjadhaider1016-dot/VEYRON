import Link from "next/link";
import { absoluteUrl } from "@/content/site";
import { JsonLd } from "./JsonLd";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href: string };

/** Visible breadcrumb trail plus BreadcrumbList structured data. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("t-label text-fg-subtle [.on-light_&]:text-graphite-muted", className)}>
        <ol className="flex flex-wrap items-center gap-2">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 ? <span aria-hidden="true">/</span> : null}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-fg-muted [.on-light_&]:text-graphite">
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} className="hover:text-fg [.on-light_&]:hover:text-graphite">
                  {c.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(c.href) })),
        }}
      />
    </>
  );
}
