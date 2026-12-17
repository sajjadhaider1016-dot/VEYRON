"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ background: "#070A12", color: "#F5F7FC", fontFamily: "system-ui, sans-serif", margin: 0 }}>
        <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ maxWidth: 520 }}>
            <p style={{ color: "#9AA7BD", letterSpacing: 2, fontSize: 12, textTransform: "uppercase" }}>VYRON</p>
            <h1 style={{ fontSize: 36, fontWeight: 500, margin: "16px 0" }}>Something went wrong.</h1>
            <p style={{ color: "#9AA7BD", lineHeight: 1.6 }}>Please reload the page. If the problem continues, try again later.</p>
            <button
              onClick={reset}
              style={{ marginTop: 24, height: 44, padding: "0 20px", borderRadius: 999, border: 0, background: "#F5F7FC", color: "#070A12", cursor: "pointer" }}
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
