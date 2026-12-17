import { Suspense } from "react";
import Link from "next/link";
import { VyronLogo } from "@/components/brand/Logo";
import { AdminNav } from "@/components/admin/AdminNav";
import { Notice } from "@/components/admin/ui";
import { requireStaff } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { signOut } from "../(auth)/actions";

/** Admin pages depend on the signed-in user, so navigation may wait for the session check. */
export const instant = false;

async function Shell({ children }: { children: React.ReactNode }) {
  const session = await requireStaff();
  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[15rem_1fr]">
      <aside className="flex flex-col gap-6 bg-ink-900 px-4 py-5 text-fg lg:sticky lg:top-0 lg:h-dvh">
        <div className="flex items-center justify-between gap-4 px-2">
          <Link href="/admin" aria-label="Admin overview">
            <VyronLogo />
          </Link>
          <span className="t-label rounded-full border border-white/15 px-2 py-0.5 text-[0.65rem] text-fg-muted">{session.role}</span>
        </div>
        <AdminNav isAdmin={session.role === "admin"} />
        <div className="mt-auto hidden border-t border-white/10 px-2 pt-4 text-[0.82rem] text-fg-muted lg:block">
          <p className="truncate" title={session.email}>
            {session.email}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <Link href="/" className="hover:text-fg">
              View site
            </Link>
            <form action={signOut}>
              <button type="submit" className="hover:text-fg">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
      <main id="main" className="min-w-0 px-5 py-8 lg:px-10">
        {children}
        <form action={signOut} className="mt-16 border-t border-graphite/10 pt-6 lg:hidden">
          <button type="submit" className="text-[0.9rem] text-graphite-muted underline">
            Sign out ({session.email})
          </button>
        </form>
      </main>
    </div>
  );
}

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  if (!isSupabaseConfigured) {
    return (
      <main id="main" className="mx-auto max-w-xl px-5 py-24">
        <Notice tone="warn">
          The admin area is not configured. Add the Supabase variables described in ENVIRONMENT.md, run the database migration, then follow
          SETUP.md to create the first administrator.
        </Notice>
      </main>
    );
  }
  return (
    <Suspense fallback={<div className="grid min-h-dvh place-items-center text-graphite-muted">Loading…</div>}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
