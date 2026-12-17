import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#070A12" }}>
        <svg width="132" height="132" viewBox="0 0 32 32">
          <path d="M4.5 6.5h5.8L16 19.4l5.7-12.9h5.8L18.6 26h-5.2z" fill="#397BFF" />
          <circle cx="16" cy="8.6" r="2.15" fill="#53D7F2" />
        </svg>
      </div>
    ),
    size,
  );
}
