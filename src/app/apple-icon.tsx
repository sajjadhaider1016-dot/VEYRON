import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#070a12" }}>
        <svg width="120" height="120" viewBox="0 0 32 32">
          <path d="M2.5 5h6.6l7.4 20.2-1.7 4.3z" fill="#eef1f7" />
          <path d="M23 3h6.6l-9.3 24.6-3.3-8.9z" fill="#527bff" />
        </svg>
      </div>
    ),
    size,
  );
}
