import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#080d1a",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "flex-end",
        padding: "80px",
        fontFamily: "system-ui, sans-serif",
        position: "relative",
      }}
    >
      {/* Top-right brand */}
      <div
        style={{
          position: "absolute",
          top: "72px",
          right: "80px",
          fontSize: "22px",
          fontWeight: 700,
          color: "#e8ecf8",
          letterSpacing: "0.06em",
        }}
      >
        KRAYTEX
      </div>

      {/* Accent line */}
      <div
        style={{
          width: "48px",
          height: "3px",
          background: "#1f4fd0",
          marginBottom: "28px",
        }}
      />

      {/* Eyebrow */}
      <div
        style={{
          fontSize: "15px",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#1f4fd0",
          marginBottom: "20px",
          fontWeight: 600,
        }}
      >
        Industrial computer vision
      </div>

      {/* Headline */}
      <div
        style={{
          fontSize: "64px",
          fontWeight: 300,
          color: "#e8ecf8",
          lineHeight: 1.08,
          marginBottom: "28px",
          maxWidth: "900px",
        }}
      >
        From footage to detection in days.
      </div>

      {/* Sub */}
      <div
        style={{
          fontSize: "20px",
          color: "#6b7a9e",
          lineHeight: 1.55,
          maxWidth: "680px",
        }}
      >
        Custom-trained YOLOv8 models deployed on your hardware. Defect
        detection, automated inspection, object tracking.
      </div>
    </div>,
    { ...size },
  );
}
