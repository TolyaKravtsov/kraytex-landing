"use client";

import { useEffect, useRef } from "react";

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

interface ScanlineVideoProps {
  src: string;
  poster?: string;
  aspectRatio?: string;
}

export function ScanlineVideo({ src, poster, aspectRatio = "16/9" }: ScanlineVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoElement.load();
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(videoElement);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: aspectRatio === "9/16" ? "clamp(200px, 30vw, 340px)" : "100%",
        alignSelf: aspectRatio === "9/16" ? "flex-start" : undefined,
        aspectRatio,
        background: "#0a0a0c",
        position: "relative",
        overflow: "hidden",
        fontFamily: "var(--font-mono)",
      }}
    >
      <video
        ref={videoRef}
        preload="none"
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      >
        {src && <source src={src} type="video/mp4" />}
      </video>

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
    </div>
  );
}
