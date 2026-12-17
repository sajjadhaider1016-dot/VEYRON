import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { adminConfig, isAdmin } from "@/lib/admin/auth";
import { LoginForm } from "./LoginForm";

async function Gate() {
  // Environment variables are read per request, never baked in at build time.
  await connection();
  if (!adminConfig().enabled)
    return (
      <div className="mt-10 max-w-xl border border-line-strong p-6 text-sm leading-relaxed text-muted">
        <p className="text-fg">The admin area is disabled on this deployment.</p>
        <p className="mt-3">
          Set <code className="font-mono text-silver">ADMIN_PASSWORD_HASH</code> and{" "}
          <code className="font-mono text-silver">ADMIN_SESSION_SECRET</code> (generate both with{" "}
          <code className="font-mono text-silver">npm run admin:hash</code>), and <code className="font-mono text-silver">DATABASE_URL</code> for
          the lead pipeline. See README.
        </p>
      </div>
    );
  if (await isAdmin()) redirect("/admin/leads");
  return <LoginForm />;
}

export default function AdminPage() {
  return (
    <>
      <p className="label text-dim">Private · not indexed</p>
      <h1 className="display mt-5 text-[clamp(2.2rem,5vw,4rem)] text-fg">VYRON admin</h1>
      <Suspense fallback={<p className="mt-10 text-muted">Loading…</p>}>
        <Gate />
      </Suspense>
    </>
  );
}
