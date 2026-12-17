"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function SiteError({ error, retry }: { error: unknown; retry: () => void }) {
  const digest = error instanceof Error && "digest" in error && typeof error.digest === "string" ? error.digest : null;
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="bg-ink-900 pb-32 pt-[calc(var(--header-h)+6rem)]">
      <div className="container-x max-w-3xl">
        <p className="t-label text-signal-300">Something went wrong</p>
        <h1 className="t-display-l mt-6">This page couldn&apos;t load.</h1>
        <p className="t-lead mt-6 text-fg-muted">
          It&apos;s our fault, not yours. Please try again. If it keeps happening, the <Link href="/contact" className="underline underline-offset-4">contact page</Link> still works.
        </p>
        {digest ? <p className="t-label mt-6 text-fg-subtle">Reference {digest}</p> : null}
        <button
          type="button"
          onClick={() => retry()}
          className="mt-10 inline-flex h-11 items-center rounded-full bg-signal-500 px-5 font-medium text-white hover:bg-signal-400"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
