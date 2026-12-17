"use client";

/** Last-resort error screen when the root layout itself fails. Keeps styling inline on purpose. */
export default function GlobalError({ error }: { error: unknown }) {
  const digest = error instanceof Error && "digest" in error && typeof error.digest === "string" ? error.digest : null;
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#070a12", color: "#eef1f7", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: 560, padding: 32 }}>
          <h1 style={{ fontSize: 32, fontWeight: 500, letterSpacing: "-0.02em" }}>VYRON is temporarily unavailable.</h1>
          <p style={{ color: "#a3acbf", lineHeight: 1.6 }}>Please refresh the page in a moment.</p>
          {digest ? <p style={{ color: "#6b7489", fontSize: 13 }}>Reference {digest}</p> : null}
        </main>
      </body>
    </html>
  );
}
