import { ImageResponse } from "next/og";

export const alt = "Fabulous Hajja Enterprise — premium Nigerian products";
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
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 82px",
          color: "#fffaf0",
          background:
            "linear-gradient(125deg, #0e3129 0%, #153f35 60%, #265c4c 100%)",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 760 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "sans-serif",
              textTransform: "uppercase",
              letterSpacing: "5px",
              color: "#d3b370",
              fontSize: 22,
            }}
          >
            Abuja • Nationwide delivery
          </div>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 0.95, marginTop: 30 }}>
            Fabulous Hajja Enterprise
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "sans-serif",
              fontSize: 26,
              lineHeight: 1.4,
              marginTop: 30,
              color: "#e8e1d4",
            }}
          >
            Premium kilishi, clothing materials, foodstuffs, furniture and livestock.
          </div>
        </div>
        <div
          style={{
            width: 260,
            height: 260,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "3px solid #c6a15b",
            borderRadius: 130,
            fontSize: 100,
            fontWeight: 700,
            background: "#fffaf0",
            color: "#153f35",
          }}
        >
          FH
        </div>
      </div>
    ),
    size,
  );
}
