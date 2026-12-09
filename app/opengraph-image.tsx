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
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #18181b 0%, #312e81 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 36, color: "#a5b4fc" }}>Free tool</div>
        <div style={{ fontSize: 80, fontWeight: 700, marginTop: 16 }}>E-commerce Profit Calculator</div>
        <div style={{ fontSize: 36, marginTop: 24, color: "#d4d4d8" }}>
          Net profit · Margin · Break-even price, instantly
        </div>
      </div>
    ),
    size,
  );
}
