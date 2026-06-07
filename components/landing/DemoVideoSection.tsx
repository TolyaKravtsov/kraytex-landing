"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ScanlineVideo } from "./ScanlineVideo";

export function DemoVideoSection() {
  const t = useTranslations("DemoVideo");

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
          <div style={{ marginBottom: "clamp(20px, 3vw, 32px)" }}>
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h2
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(22px, 3vw, 36px)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "var(--cv-text)",
                marginTop: "12px",
                marginBottom: 0,
              }}
            >
              {t("heading")}
            </h2>
          </div>
        </Reveal>
        <Reveal>
          <ScanlineVideo src="/demo/demo-screen.mp4" poster="/demo/demo-screen-poster.jpg" aspectRatio="16/9" />
        </Reveal>
      </div>
    </section>
  );
}
