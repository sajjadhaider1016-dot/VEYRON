import { ImageResponse } from "next/og";

export const alt = "VYRON — AI Systems That Move Business Forward.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated social sharing image (also used for Twitter cards). */
export default function OpengraphImage() {
  const nodes = Array.from({ length: 46 }, (_, i) => {
    const golden = Math.PI * (3 - Math.sqrt(5));
    const y = 1 - (i / 45) * 2;
    const r = Math.sqrt(1 - y * y);
    return { x: 880 + Math.cos(golden * i) * r * 210, y: 315 + y * 210, s: 3 + (i % 3) };
  });
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "radial-gradient(ellipse 70% 80% at 75% 50%, #12224a 0%, #070A12 65%)",
          color: "#F5F7FC",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {nodes.map((n, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: n.x,
              top: n.y,
              width: n.s,
              height: n.s,
              borderRadius: 999,
              background: i % 4 === 0 ? "#53D7F2" : "#6D9DFF",
              opacity: 0.85,
            }}
          />
        ))}
        <div style={{ position: "absolute", left: 760, top: 195, width: 240, height: 240, borderRadius: 999, border: "1px solid rgba(83,215,242,0.35)", display: "flex" }} />
        <div style={{ position: "absolute", left: 830, top: 265, width: 100, height: 100, borderRadius: 999, background: "radial-gradient(circle, rgba(83,215,242,0.9), rgba(57,123,255,0.25) 55%, rgba(57,123,255,0) 75%)", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="52" height="52" viewBox="0 0 32 32">
              <path d="M4.5 6.5h5.8L16 19.4l5.7-12.9h5.8L18.6 26h-5.2z" fill="#397BFF" />
              <circle cx="16" cy="8.6" r="2.15" fill="#53D7F2" />
            </svg>
            <div style={{ fontSize: 30, letterSpacing: 12, fontWeight: 600 }}>VYRON</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
            <div style={{ fontSize: 68, lineHeight: 1.02, letterSpacing: -2, fontWeight: 600 }}>AI Systems That Move Business Forward.</div>
            <div style={{ marginTop: 26, fontSize: 24, color: "#9AA7BD", lineHeight: 1.4 }}>
              Intelligent products, autonomous agents and business automation systems.
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
