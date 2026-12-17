import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { bookingUrl } from "@/lib/env";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-fg px-4 py-2 text-sm font-medium text-ink-900 focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header ctaHref={bookingUrl ?? "/contact?intent=discovery-call"} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </MotionProvider>
  );
}
