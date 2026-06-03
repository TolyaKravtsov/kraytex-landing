"use client";

const ACCENT_COLOR = "#1f4fd0";
const WARNING_COLOR = "#f97316";

function BoundingBox({
  top,
  left,
  width,
  right,
  height,
  label,
  confidence,
  isWarning,
  animationDelay,
}: {
  top: string;
  left: string;
  width?: string;
  right?: string;
  height: string;
  label: string;
  confidence: string;
  isWarning: boolean;
  animationDelay: string;
}) {
  const borderColor = isWarning ? WARNING_COLOR : ACCENT_COLOR;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        width,
        right,
        height,
        border: `1px solid ${borderColor}`,
        animation: `cv-box-appear 0.4s ${animationDelay} ease-out both`,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-1px",
          left: "-1px",
          background: borderColor,
          color: isWarning ? "#fff" : "#f5f6fb",
          fontSize: "9px",
          fontWeight: 600,
          padding: "1px 5px",
          letterSpacing: "0.06em",
          fontFamily: "var(--font-mono)",
        }}
      >
        {label} · {confidence}%
      </div>
    </div>
  );
}

export function DetectionScene() {
  return (
    <div style={{ position: "absolute", inset: "28px 0 36px 0" }}>
      <div
        style={{
          position: "absolute",
          top: "42%",
          left: "8%",
          right: "8%",
          height: "18%",
          background: "#2a2e38",
          border: "1px solid #3a3f4a",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "25%",
          width: "3%",
          height: "60%",
          background: "#232730",
          border: "1px solid #3a3f4a",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "70%",
          width: "3%",
          height: "60%",
          background: "#232730",
          border: "1px solid #3a3f4a",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: "52%",
          width: "80px",
          height: "50px",
          background:
            "radial-gradient(ellipse, rgba(249,115,22,0.35) 0%, rgba(249,115,22,0.08) 50%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <BoundingBox
        top="36%"
        left="7%"
        right="7%"
        height="30%"
        label="PIPELINE"
        confidence="99.8"
        isWarning={false}
        animationDelay="0s"
      />
      <BoundingBox
        top="18%"
        left="22%"
        width="10%"
        height="65%"
        label="VALVE_01"
        confidence="97.2"
        isWarning={false}
        animationDelay="0.15s"
      />
      <BoundingBox
        top="32%"
        left="50%"
        width="16%"
        height="36%"
        label="CORROSION"
        confidence="94.6"
        isWarning
        animationDelay="0.3s"
      />
    </div>
  );
}
