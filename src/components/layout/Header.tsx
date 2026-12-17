"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { VyronLogo } from "@/components/brand/Logo";
import { primaryNav } from "@/content/site";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Floating header. Transparent over the hero, it settles into a compact dark
 * bar once the page scrolls. The mobile menu is a separate full-screen sheet
 * with its own layout, focus trap and Escape handling.
 */
/** Pages whose first section is light. The header switches to dark text there until it turns solid. */
const LIGHT_TOP = [/^\/contact$/, /^\/insights(\/.*)?$/, /^\/industries\/[^/]+$/, /^\/privacy$/, /^\/terms$/];

export function Header({ ctaHref }: { ctaHref: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const reduce = usePrefersReducedMotion();
  const menuButton = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  // Close the menu when the route changes (state adjusted during render, no effect needed).
  if (open && openedAt !== pathname) {
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    menuButton.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const { body } = document;
    const prev = body.style.overflow;
    body.style.overflow = "hidden";
    const first = sheet.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && sheet.current) {
        const focusables = Array.from(sheet.current.querySelectorAll<HTMLElement>("a, button"));
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl?.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const solid = scrolled || open;
  const light = !solid && LIGHT_TOP.some((re) => re.test(pathname));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto mt-0 flex h-[var(--header-h)] max-w-[84rem] items-center justify-between gap-6 px-[var(--gutter)] transition-[margin,background-color,border-color,box-shadow,border-radius,height] duration-500 ease-[var(--ease-out-expo)]",
          solid &&
            "lg:mt-3 lg:h-16 lg:max-w-[min(84rem,calc(100%-2rem))] lg:rounded-full lg:border lg:border-white/10 lg:bg-ink-900/75 lg:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] lg:backdrop-blur-xl lg:px-6",
          solid && "max-lg:border-b max-lg:border-white/10 max-lg:bg-ink-900/90 max-lg:backdrop-blur-xl",
        )}
      >
        <Link href="/" className={cn("relative z-10 -m-1 p-1 transition-colors", light ? "text-graphite" : "text-fg")} aria-label="VYRON home">
          <VyronLogo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-[0.9rem] transition-colors duration-200",
                      light
                        ? active
                          ? "text-graphite"
                          : "text-graphite-muted hover:text-graphite"
                        : active
                          ? "text-fg"
                          : "text-fg-muted hover:text-fg",
                    )}
                  >
                    {item.label}
                    {active ? <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-signal-400" /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={ctaHref}
            className={cn(
              "group hidden h-10 items-center gap-2 rounded-full px-4.5 text-[0.875rem] font-medium transition-colors sm:inline-flex",
              light ? "bg-graphite text-paper hover:bg-signal-600" : "bg-fg text-ink-900 hover:bg-signal-300",
            )}
          >
            Book a discovery call
            <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
          </Link>
          <button
            ref={menuButton}
            type="button"
            className={cn(
              "relative z-10 inline-flex size-11 items-center justify-center rounded-full border transition-colors lg:hidden",
              light ? "border-graphite/20 text-graphite" : "border-white/12 text-fg",
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => {
              setOpenedAt(pathname);
              setOpen((v) => !v);
            }}
          >
            <span aria-hidden="true" className="relative block h-3 w-4.5">
              <span className={cn("absolute left-0 block h-px w-full bg-current transition-transform duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 block h-px w-full bg-current transition-transform duration-300", open ? "top-1.5 -rotate-45" : "top-3")} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={sheet}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 top-[var(--header-h)] z-40 flex flex-col overflow-y-auto bg-ink-950 lg:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col pb-10 pt-6">
              <ul className="divide-y divide-white/8 border-y border-white/8">
                {primaryNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.04 * i }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className="flex items-baseline justify-between py-4 text-[1.9rem] font-medium tracking-[-0.03em] text-fg aria-[current=page]:text-signal-300"
                    >
                      {item.label}
                      <span aria-hidden="true" className="t-label text-fg-subtle">0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8">
                <p className="t-label text-fg-subtle">Services</p>
                <ul className="mt-3 grid gap-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="text-fg-muted hover:text-fg">
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-10">
                <Link
                  href={ctaHref}
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-signal-500 text-base font-medium text-white"
                >
                  Book a discovery call <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link href="/contact" className="mt-3 flex h-12 w-full items-center justify-center rounded-full border border-white/15 text-fg">
                  Send a project enquiry
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
