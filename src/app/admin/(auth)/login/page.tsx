import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/AuthForms";

export const metadata: Metadata = { title: "Sign in" };

async function Form({ searchParams }: { searchParams: PageProps<"/admin/login">["searchParams"] }) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "/admin";
  return <LoginForm next={next} linkError={sp.error === "link"} />;
}

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <>
      <h1 className="text-[1.4rem] font-medium tracking-[-0.02em]">Sign in</h1>
      <p className="mb-6 mt-1 text-[0.9rem] text-graphite-muted">VYRON administrators only.</p>
      <Suspense fallback={<div className="h-64" />}>
        <Form searchParams={searchParams} />
      </Suspense>
    </>
  );
}
