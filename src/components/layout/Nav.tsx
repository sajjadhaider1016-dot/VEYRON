"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { primaryNav } from "@/content/site";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu whenever the route changes.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="pointer-events-auto absolute left-4 top-3 z-[70] -translate-y-24 bg-fg px-4 py-2 text-sm text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <div
        className={`pointer-events-auto relative z-[55] border-b transition-[background-color,border-color,backdrop-filter] duration-700 ease-out-expo ${
          scrolled || open ? "border-line bg-ink/70 backdrop-blur-xl" : "border-transparent"
        }`}
      >
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between md:h-[4.5rem]">
          <Link href="/" aria-label="VYRON home" className="rounded-full">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {primaryNav
              .filter((item) => item.href !== "/contact")
              .map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex items-center gap-2 px-3.5 py-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
                        active ? "text-fg" : "text-muted hover:text-fg"
                      }`}
                    >
                      <span
                        className={`h-1 w-1 bg-cyan transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0 group-hover:opacity-60"}`}
                        aria-hidden
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            <li>
              <Link
                href="/contact"
                aria-current={pathname === "/contact" ? "page" : undefined}
                className={`px-3.5 py-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-colors ${
                  pathname === "/contact" ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden h-10 items-center gap-2 border border-line-strong px-5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-fg transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-ink sm:inline-flex"
            >
              Get in Touch
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center border border-line-strong text-fg lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-4" aria-hidden>
                <span
                  className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="pointer-events-auto fixed inset-0 z-50 overflow-y-auto bg-ink/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container-x flex min-h-full flex-col pb-10 pt-28">
              <p className="eyebrow mb-6">Navigate</p>
              <ul className="flex flex-col">
                {primaryNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b hairline"
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className="flex items-baseline justify-between py-4 font-display text-[2rem] font-semibold tracking-tight text-fg [font-stretch:115%]"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                      <span className="font-mono text-xs text-dim">0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex h-14 w-full items-center justify-center bg-fg font-mono text-xs uppercase tracking-[0.16em] text-ink"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
