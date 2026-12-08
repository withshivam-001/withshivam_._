import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = "Shivam, full-stack developer and UI/UX designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#af3929", color: "#fff6e8", padding: "58px 68px", flexDirection: "column", justifyContent: "space-between" }}>
      <span style={{ fontSize: 29, color: "#ffd1b7" }}>withshivam.</span>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 150, lineHeight: 0.96, letterSpacing: -9, fontWeight: 800 }}>SHIVAM</span>
      </div>
      <span style={{ fontSize: 30 }}>{profile.role}</span>
    </div>,
    size,
  );
}
