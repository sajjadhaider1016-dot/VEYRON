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
        className="pointer-events-auto absolute left-4 top-3 z-[70] -translate-y-24 rounded-full bg-fg px-4 py-2 text-sm text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className={`pointer-events-auto relative z-[55] transition-[padding] duration-700 ease-out-expo ${scrolled ? "pt-3" : "pt-4 md:pt-6"}`}>
        <nav
          aria-label="Primary"
          className={`mx-auto flex h-14 w-[calc(100%-1.5rem)] max-w-[84rem] items-center justify-between rounded-full pl-5 pr-2 transition-[background-color,box-shadow,backdrop-filter] duration-700 ease-out-expo md:h-16 md:w-[calc(100%-3rem)] md:pl-7 ${
            scrolled || open
              ? "bg-ink-2/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(148,170,214,0.16),0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              : "bg-transparent shadow-[0_0_0_1px_rgba(148,170,214,0)]"
          }`}
        >
          <Link href="/" aria-label="VYRON home" className="rounded-full">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {primaryNav
              .filter((item) => item.href !== "/contact")
              .map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex items-center rounded-full px-4 py-2 text-[0.88rem] transition-colors duration-300 ${
                        active ? "text-fg" : "text-muted hover:text-fg"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className={`absolute bottom-0.5 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_10px_2px_rgba(47,107,255,0.9)] transition-opacity duration-300 ${
                          active ? "opacity-100" : "opacity-0 group-hover:opacity-70"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              className="group hidden h-10 items-center gap-2.5 rounded-full bg-volt pl-5 pr-1.5 text-[0.85rem] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_30px_-8px_rgba(47,107,255,0.9)] transition-colors duration-300 hover:bg-[#4f88ff] sm:inline-flex md:h-11"
            >
              Start a project
              <span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-volt md:h-8 md:w-8">
                <svg viewBox="0 0 16 16" className="h-3 w-3 -rotate-45 transition-transform duration-500 group-hover:rotate-0">
                  <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </span>
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] text-fg shadow-[inset_0_0_0_1px_rgba(178,196,232,0.25)] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-4" aria-hidden>
                <span className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
                <span className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
              </span>
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="pointer-events-auto fixed inset-0 z-50 overflow-y-auto bg-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div aria-hidden className="absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(70%_60%_at_80%_0%,rgba(47,107,255,0.35),transparent_70%)]" />
            <div className="container-x relative flex min-h-full flex-col pb-8 pt-28">
              <p className="label mb-6 text-dim">Menu</p>
              <ul className="flex flex-col">
                {primaryNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.045, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className="group flex items-baseline gap-4 py-2.5 font-display text-[2.6rem] font-normal leading-none tracking-[-0.05em] text-fg/90 aria-[current=page]:text-cyan"
                      onClick={() => setOpen(false)}
                    >
                      <span className="w-7 font-mono text-[0.65rem] tracking-[0.18em] text-dim">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="beam mt-10 opacity-60" aria-hidden />
              <div className="mt-auto pt-10">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex h-14 w-full items-center justify-center rounded-full bg-volt text-[0.95rem] font-medium text-white shadow-[0_14px_40px_-10px_rgba(47,107,255,0.9)]"
                >
                  Start a project
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
