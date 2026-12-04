import { ImageResponse } from "next/og";

export const alt = "As-it sine — Websites, Mobile Apps, SaaS & Autonomous AI Agents";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #050814 0%, #0b1124 55%, #111b3a 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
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
              padding: "10px 22px",
              borderRadius: "999px",
              background: "linear-gradient(135deg, #06b6d4 0%, #2563eb 52%, #7c3aed 100%)",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.06em",
            }}
          >
            As-it sine
          </div>
          <div style={{ fontSize: 22, color: "#38bdf8", fontWeight: 600 }}>
            asitsine.com
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Software Engineered in Harmonic Precision.
          </div>
          <div style={{ fontSize: 28, color: "#cbd5e1", lineHeight: 1.35 }}>
            Websites • Mobile Apps • Scalable SaaS • Autonomous AI Agents
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148,163,184,0.25)",
            paddingTop: "24px",
            fontSize: 22,
            color: "#94a3b8",
          }}
        >
          <div>Now Shipping: As-it sine HotelOS (24/7 WhatsApp AI Concierge)</div>
          <div style={{ color: "#38bdf8", fontWeight: 600 }}>Pune, India • Global</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
