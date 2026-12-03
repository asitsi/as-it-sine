import { ImageResponse } from "next/og";

export const alt = "AS-IT SINE HotelOS — 24/7 WhatsApp AI Concierge & Direct Booking Engine";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function HotelOsOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          background: "linear-gradient(135deg, #050814 0%, #09142c 52%, #131c42 100%)",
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
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            NEWLY LAUNCHED • AS-IT SINE HotelOS
          </div>
          <div style={{ fontSize: 22, color: "#38bdf8", fontWeight: 600 }}>
            asitsine.com/hotel-os
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            24/7 WhatsApp AI Concierge & Direct Booking Engine for Hotels
          </div>
          <div style={{ fontSize: 26, color: "#cbd5e1", lineHeight: 1.35 }}>
            0% OTA Commission • In-Room QR Dining • 10-Sec Pre-Check-In KYC
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148,163,184,0.25)",
            paddingTop: "22px",
            fontSize: 21,
            color: "#94a3b8",
          }}
        >
          <div>Syncs with eZee, STAAH, Goibibo & MakeMyTrip</div>
          <div style={{ color: "#34d399", fontWeight: 700 }}>
            100% Direct Bank Payouts
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
