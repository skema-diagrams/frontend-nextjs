import { ImageResponse } from "next/og";

export const alt = "Skema: ERD generator and schema to diagram tool";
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
          justifyContent: "center",
          padding: 80,
          color: "#F5F7FF",
          background: "linear-gradient(135deg, #0B1020 0%, #1B1F4B 60%, #243B8F 100%)",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 700, color: "#22D3EE" }}>Skema</div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, marginTop: 24 }}>
          Schema to diagram, instantly
        </div>
        <div style={{ fontSize: 36, marginTop: 28, color: "#A5AECB" }}>
          Free ERD generator and diagram canvas
        </div>
      </div>
    ),
    size,
  );
}
