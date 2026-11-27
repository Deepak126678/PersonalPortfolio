import { ImageResponse } from "next/og";

export const alt = "Deepak Kumar Thakur — AI & Application Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#06070a",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(34, 211, 238, 0.16), transparent 45%), radial-gradient(circle at 20% 80%, rgba(99, 102, 241, 0.16), transparent 45%)",
          padding: "64px",
          color: "#f4f4f5",
          fontFamily: "system-ui, sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "24px",
              fontWeight: 600,
              color: "#22d3ee",
            }}
          >
            <span>deepak.ai</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(52, 211, 153, 0.3)",
              color: "#6ee7b7",
              fontSize: "18px",
            }}
          >
            <span>Application Developer @ Wakencode Technologies</span>
          </div>
        </div>

        {/* Main title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "64px", fontWeight: 700, letterSpacing: "-0.02em", color: "#ffffff" }}>
            Deepak Kumar Thakur
          </div>
          <div style={{ fontSize: "30px", lineHeight: 1.35, color: "#a5f3fc", maxWidth: "960px" }}>
            Building production Agentic AI systems, Custom Salesforce MCP servers, and Java Spring Boot + LangChain4j backends.
          </div>
        </div>

        {/* Bottom metrics pills */}
        <div style={{ display: "flex", gap: "18px" }}>
          {[
            "2 Years Experience",
            ">90% AI Eval Accuracy",
            "Custom MCP + LangChain4j",
            "Agentforce & Claude Certified",
          ].map((pill) => (
            <div
              key={pill}
              style={{
                padding: "12px 20px",
                borderRadius: "12px",
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: "#e4e4e7",
                fontSize: "18px",
                fontWeight: 500,
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
