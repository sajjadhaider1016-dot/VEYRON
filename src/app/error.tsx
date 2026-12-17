"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="flex min-h-[80svh] items-center pt-24">
      <div className="container-x">
        <p className="eyebrow text-bad">Something went wrong</p>
        <h1 className="display mt-6 max-w-3xl text-[clamp(2.4rem,6vw,5rem)] text-fg">We could not load this page.</h1>
        <p className="mt-6 max-w-lg text-lg text-muted">
          This is on our side. Please try again; if the problem continues, let us know via the contact page.
          {error.digest && <span className="mt-2 block font-mono text-sm text-dim">Reference: {error.digest}</span>}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button onClick={reset} className="h-12 rounded-full bg-fg px-6 text-sm font-medium text-ink hover:bg-white">
            Try again
          </button>
          <Link href="/" className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-sm text-fg hover:border-fg/60">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
