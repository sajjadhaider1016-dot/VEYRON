import Link from "next/link";
import { VyronLogo } from "@/components/brand/Logo";
import { isSupabaseConfigured } from "@/lib/env";
import { Notice } from "@/components/admin/ui";

export default function AuthLayout({ children }: LayoutProps<"/admin">) {
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-ink-900 px-5 py-16">
      <div className="w-full max-w-sm">
        <Link href="/" aria-label="VYRON website" className="mb-10 inline-block text-fg">
          <VyronLogo />
        </Link>
        <div className="rounded-xl bg-paper p-7 text-graphite shadow-2xl">
          {isSupabaseConfigured ? (
            children
          ) : (
            <Notice tone="warn">
              The admin area needs Supabase. Add the Supabase variables described in ENVIRONMENT.md, then follow SETUP.md to create the first
              administrator.
            </Notice>
          )}
        </div>
      </div>
    </main>
  );
}
