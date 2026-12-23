import { ImageResponse } from "next/og";

// Link preview card for the home and landing pages (WhatsApp, Facebook, X, iMessage...).
// Invitations replace it with their own cover photo.
export const alt = "celebra.events — Invitaciones digitales interactivas para bodas, XV años y bautizos";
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
          padding: "72px 80px",
          background: "linear-gradient(135deg, #1A3C34 0%, #0F2620 100%)",
          color: "#FAF8F5"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="84" height="84" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="14" fill="#FDE68A" fillOpacity="0.12" />
            <path
              d="M41.2 21.6A14 14 0 1 0 41.2 42.4"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </svg>
          <span style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>celebra.events</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2, maxWidth: 980 }}>
            Invitaciones digitales que emocionan
          </span>
          <span style={{ fontSize: 32, color: "#FDE68A" }}>
            Bodas • XV años • Bautizos — con confirmación por WhatsApp
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#D6D3D1" }}>
          <span>Sello de lacre • Música • Pases por familia</span>
          <span>Desde $299 MXN</span>
        </div>
      </div>
    ),
    size
  );
}
