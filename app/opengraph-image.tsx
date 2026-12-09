import { ImageResponse } from "next/og";

export const alt = "E-commerce Profit Calculator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(circle at 85% 0%, #2a3a12 0%, #0a0e17 55%)",
          color: "#e8ebf1",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 620 }}>
          <div style={{ fontSize: 26, color: "#c8f169", letterSpacing: 4 }}>{"// UNIT ECONOMICS"}</div>
          <div style={{ fontSize: 76, fontWeight: 700, marginTop: 20, lineHeight: 1.05 }}>
            Know what you actually make on every sale.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 330,
            padding: 36,
            background: "#fbf8f0",
            color: "#1c1a17",
            borderRadius: 18,
            fontSize: 24,
          }}
        >
          <div style={{ fontSize: 20, letterSpacing: 5, alignSelf: "center" }}>PROFIT RECEIPT</div>
          <div style={{ borderTop: "2px dashed #1c1a1755", margin: "22px 0" }} />
          <div style={{ fontSize: 18, color: "#6b6457", letterSpacing: 3 }}>NET PROFIT</div>
          <div style={{ fontSize: 64, fontWeight: 700, color: "#15803d" }}>$21.00</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
            <span>Margin 42%</span>
            <span>BE $26.67</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
