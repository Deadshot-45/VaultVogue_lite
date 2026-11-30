import { ImageResponse } from "next/og";

export const runtime = "nodejs";

export const alt = "VAULT VOGUE — Archival Atelier & Editorial Fashion";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#080B12",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "8px 24px",
            borderRadius: "9999px",
            border: "1px solid rgba(183, 110, 121, 0.4)",
            background: "rgba(183, 110, 121, 0.08)",
            color: "#B76E79",
            fontSize: "14px",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            marginBottom: "36px",
          }}
        >
          Cryptographic NFC Provenance • Editorial Archive
        </div>

        <div
          style={{
            fontSize: "76px",
            fontWeight: 300,
            letterSpacing: "0.18em",
            color: "#FAF8F5",
            textAlign: "center",
            textTransform: "uppercase",
            marginBottom: "20px",
          }}
        >
          VAULT VOGUE
        </div>

        <div
          style={{
            fontSize: "22px",
            color: "#A0A7B5",
            letterSpacing: "0.12em",
            textAlign: "center",
            maxWidth: "850px",
            lineHeight: 1.4,
            textTransform: "uppercase",
          }}
        >
          Curated Luxury Silhouettes & Architectural Outerwear
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
