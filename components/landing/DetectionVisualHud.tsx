"use client";

interface StatusBarProps {
  timeDisplay: string;
}

export function DetectionStatusBar({ timeDisplay }: StatusBarProps) {
  const barStyle: React.CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "28px",
    background: "rgba(0,0,0,0.7)",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    paddingLeft: "12px",
    paddingRight: "12px",
    fontSize: "10px",
    color: "#8b8f99",
    zIndex: 20,
    fontFamily: "var(--font-mono)",
    overflow: "hidden",
  };

  return (
    <div style={barStyle}>
      <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        <span
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "#ef4444",
            animation: "cv-blink 1s step-end infinite",
          }}
        />
        <span style={{ color: "#ef4444", fontWeight: 600 }}>REC</span>
      </span>
      <span style={{ flexShrink: 0 }}>STREAM_01</span>
      <span style={{ flexShrink: 1, overflow: "hidden", whiteSpace: "nowrap" }}>
        30 FPS
      </span>
      <span style={{ flexShrink: 2, overflow: "hidden", whiteSpace: "nowrap" }}>
        1920×1080
      </span>
      <span
        style={{
          marginLeft: "auto",
          color: "#eceae3",
          flexShrink: 0,
          paddingLeft: "4px",
        }}
      >
        {timeDisplay}
      </span>
    </div>
  );
}

export function DetectionDataBar() {
  const accentColor = "#1f4fd0";
  const barStyle: React.CSSProperties = {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "36px",
    background: "rgba(0,0,0,0.8)",
    borderTop: "1px solid rgba(255,255,255,0.06)",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    paddingLeft: "12px",
    paddingRight: "12px",
    fontSize: "10px",
    color: "#8b8f99",
    zIndex: 20,
    fontFamily: "var(--font-mono)",
    overflow: "hidden",
  };

  return (
    <div style={barStyle}>
      <span style={{ flexShrink: 0 }}>
        DETECTIONS{" "}
        <span style={{ color: accentColor, fontWeight: 600 }}>3</span>
      </span>
      <span style={{ flexShrink: 0 }}>
        LATENCY <span style={{ color: "#eceae3" }}>47ms</span>
      </span>
      <span style={{ flexShrink: 1, overflow: "hidden", whiteSpace: "nowrap" }}>
        MODEL <span style={{ color: "#eceae3" }}>v2.4.1</span>
      </span>
      <span style={{ marginLeft: "auto", flexShrink: 0, paddingLeft: "4px" }}>
        ACC <span style={{ color: accentColor, fontWeight: 600 }}>99.7%</span>
      </span>
    </div>
  );
}
