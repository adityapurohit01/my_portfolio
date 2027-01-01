import { ImageResponse } from "next/og";

export const alt = "Aditya Purohit — AI Engineer & Systems Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#050507",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", color: "#67e8f9", fontSize: 24, letterSpacing: 5 }}>
          AI ENGINEER · SYSTEMS ARCHITECT · 4× HACKATHON WINNER
        </div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 74, fontWeight: 700, lineHeight: 1.05 }}>
          Aditya Purohit
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 32, color: "#a1a1aa", maxWidth: 940, lineHeight: 1.35 }}>
          Autonomous coding &amp; VC agents · AI video pipelines · Multimodal RAG · Browser automation
        </div>
        <div style={{ display: "flex", marginTop: 52, fontSize: 22, color: "#71717a" }}>
          adityapurohit.vercel.app · github.com/adityapurohit01
        </div>
      </div>
    ),
    size
  );
}
