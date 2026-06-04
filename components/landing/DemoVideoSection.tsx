"use client";

import { Reveal } from "@/components/ui/Reveal";
import { ScanlineVideo } from "./ScanlineVideo";

export function DemoVideoSection() {
  return (
    <section
      style={{
        background: "var(--cv-bg)",
        paddingLeft: "clamp(22px, 5vw, 80px)",
        paddingRight: "clamp(22px, 5vw, 80px)",
        paddingTop: "clamp(48px, 6vw, 80px)",
        paddingBottom: "clamp(48px, 6vw, 80px)",
      }}
    >
      <div style={{ maxWidth: "1240px", margin: "0 auto" }}>
        <Reveal>
          <ScanlineVideo
            src="/demo/demo-screen.mp4"
            poster="/demo/demo-screen-poster.jpg"
            aspectRatio="16/9"
          />
        </Reveal>
      </div>
    </section>
  );
}
