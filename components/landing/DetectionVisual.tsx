"use client";

import { useEffect, useState } from "react";
import { DetectionStatusBar, DetectionDataBar } from "./DetectionVisualHud";
import { DetectionScene } from "./DetectionVisualScene";

const INITIAL_SECONDS = 42 * 60 + 17;

function formatTime(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds]
    .map((unit) => String(unit).padStart(2, "0"))
    .join(":");
}

const ACCENT_COLOR = "#1f4fd0";

const CORNER_POSITIONS = [
  {
    top: 12,
    left: 12,
    borderTop: "2px solid",
    borderLeft: "2px solid",
    borderBottom: "none",
    borderRight: "none",
  },
  {
    top: 12,
    right: 12,
    borderTop: "2px solid",
    borderRight: "2px solid",
    borderBottom: "none",
    borderLeft: "none",
  },
  {
    bottom: 12,
    left: 12,
    borderBottom: "2px solid",
    borderLeft: "2px solid",
    borderTop: "none",
    borderRight: "none",
  },
  {
    bottom: 12,
    right: 12,
    borderBottom: "2px solid",
    borderRight: "2px solid",
    borderTop: "none",
    borderLeft: "none",
  },
] as const;

export function DetectionVisual() {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setElapsedSeconds((previous) => previous + 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "560px",
        aspectRatio: "4/3",
        background: "#0a0a0c",
        position: "relative",
        overflow: "hidden",
        fontFamily: "var(--font-mono)",
      }}
    >
      {/* Grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Scan line */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          height: "2px",
          zIndex: 10,
          pointerEvents: "none",
          background: `linear-gradient(90deg, transparent, ${ACCENT_COLOR}, transparent)`,
          animation: "cv-scan 3.4s linear infinite",
        }}
      />

      {/* Corner brackets */}
      {CORNER_POSITIONS.map((cornerStyle, cornerIndex) => (
        <div
          key={cornerIndex}
          style={{
            position: "absolute",
            width: "16px",
            height: "16px",
            borderColor: ACCENT_COLOR,
            ...cornerStyle,
          }}
        />
      ))}

      <DetectionStatusBar
        timeDisplay={formatTime(INITIAL_SECONDS + elapsedSeconds)}
      />
      <DetectionScene />
      <DetectionDataBar />
    </div>
  );
}
