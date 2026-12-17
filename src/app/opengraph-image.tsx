import { ImageResponse } from "next/og";

export const alt = "VYRON — AI Technology & Software. Intelligence, engineered for impact.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social card: the VYRON mark, name and positioning on ink. Generated at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(circle at 85% 20%, rgba(82,123,255,0.28), rgba(7,10,18,0) 55%), #070a12",
          color: "#eef1f7",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <path d="M2.5 5h6.6l7.4 20.2-1.7 4.3z" fill="#eef1f7" />
            <path d="M23 3h6.6l-9.3 24.6-3.3-8.9z" fill="#527bff" />
          </svg>
          <div style={{ fontSize: 40, letterSpacing: 10, fontWeight: 600 }}>VYRON</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#8da6ff", letterSpacing: 2 }}>AI technology & software</div>
          <div style={{ fontSize: 84, lineHeight: 1.02, letterSpacing: -3, marginTop: 20, fontWeight: 600 }}>Intelligence.</div>
          <div style={{ fontSize: 84, lineHeight: 1.02, letterSpacing: -3, fontWeight: 600, color: "#a3acbf" }}>Engineered for impact.</div>
        </div>
      </div>
    ),
    size,
  );
}
