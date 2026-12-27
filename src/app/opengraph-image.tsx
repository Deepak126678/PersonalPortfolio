import { ImageResponse } from "next/og";

export const alt = "Deepak Kumar Thakur — Engineering intelligent systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundColor: "#f4f1ea", padding: 64, color: "#211e19", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "2px solid #211e19", paddingBottom: 22, fontSize: 27 }}>
        <span>Deepak Thakur.</span><span style={{ color: "#9c4525" }}>Software Engineer</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, lineHeight: 1.16 }}>
        <span>Engineering</span><span style={{ color: "#a74421" }}>intelligent systems.</span>
      </div>
      <div style={{ display: "flex", borderTop: "1px solid #211e19", paddingTop: 26, fontSize: 25 }}>Backend Engineering · Enterprise Integrations · AI</div>
    </div>, size
  );
}
