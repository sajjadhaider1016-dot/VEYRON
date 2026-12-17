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
        className="pointer-events-auto absolute left-4 top-3 z-[70] -translate-y-24 rounded-[3px] bg-fg px-4 py-2 text-sm text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <div
        className={`pointer-events-auto relative z-[55] border-b transition-[background-color,border-color,backdrop-filter] duration-700 ease-out-expo ${
          scrolled || open ? "border-line bg-ink/85 backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between md:h-[4.5rem]">
          <Link href="/" aria-label="VYRON home" className="rounded-sm">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {primaryNav
              .filter((item) => item.href !== "/contact")
              .map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex items-center gap-2 py-2 text-[0.86rem] transition-colors duration-300 ${active ? "text-fg" : "text-muted hover:text-fg"}`}
                    >
                      <span
                        aria-hidden
                        className={`h-1 w-1 bg-blue transition-[opacity,transform] duration-300 ${active ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                      />
                      <span className="link-draw">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              className="group relative hidden h-10 items-center gap-2.5 overflow-hidden rounded-[3px] bg-fg px-4 text-[0.84rem] font-medium text-ink before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-blue before:transition-transform before:duration-500 before:ease-out-expo hover:before:scale-y-100 sm:inline-flex"
            >
              <span className="relative">Start a project</span>
              <svg aria-hidden viewBox="0 0 16 16" className="relative h-3 w-3 transition-transform duration-500 group-hover:translate-x-0.5">
                <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] text-fg shadow-[inset_0_0_0_1px_var(--color-line-strong)] lg:hidden"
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
                      className="group flex items-baseline gap-4 border-b border-line py-3.5 font-display text-[2.3rem] font-medium leading-none tracking-[-0.04em] text-fg aria-[current=page]:text-blue"
                      onClick={() => setOpen(false)}
                    >
                      <span className="w-7 font-mono text-[0.65rem] tracking-[0.18em] text-dim">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
                            <div className="mt-auto pt-10">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex h-14 w-full items-center justify-center rounded-[3px] bg-fg text-[0.95rem] font-medium text-ink"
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
