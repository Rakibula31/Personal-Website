import { ImageResponse } from "next/og";

export const alt = "Rakibul Alam — Last Bus Home";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", background: "#8472e0", color: "#fff6da" }}>
        <div style={{ fontSize: 120, fontWeight: 800, textShadow: "0 8px #22203e" }}>Rakibul Alam</div>
        <div style={{ marginTop: 28, padding: "10px 28px", borderRadius: 40, background: "#22203e", fontSize: 38 }}>
          Q31 · Last Bus Home · Queens, NY
        </div>
      </div>
    ),
    size,
  );
}
