"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeroVideo } from "./HeroVideo";
import RotatingText from "@/components/RotatingText";
import { HeroCta } from "./HeroCta";

const SHOWCASE_VIDEO_SRC = process.env.NEXT_PUBLIC_SHOWCASE_VIDEO_URL ?? "";

export function HeroSection() {
  const translations = useTranslations("Hero");
  const rotatingWords = translations.raw("rotatingWords") as string[];

  return (
    <section
      style={{
        background: "var(--cv-bg)",
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        paddingLeft: "clamp(22px, 5vw, 80px)",
        paddingRight: "clamp(22px, 5vw, 80px)",
        paddingTop: "clamp(48px, 6vw, 80px)",
        paddingBottom: "clamp(48px, 6vw, 80px)",
      }}
    >
      <div
        style={{
          maxWidth: "1240px",
          width: "100%",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
          gap: "clamp(40px, 6vw, 80px)",
          alignItems: "center",
        }}
      >
        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <Reveal immediate delay={0}>
            <Eyebrow>{translations("eyebrow")}</Eyebrow>
          </Reveal>

          <Reveal immediate delay={80}>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(36px, 7.5vw, 104px)",
                fontWeight: 300,
                lineHeight: 1.04,
                letterSpacing: "-0.02em",
                color: "var(--cv-text)",
                margin: 0,
              }}
            >
              <span style={{ display: "block" }}>
                {translations("heading1")}
              </span>
              <span style={{ display: "block" }}>
                {translations("heading2pre")}{" "}
                <em
                  style={{
                    fontStyle: "italic",
                    color: "var(--cv-accent)",
                    fontWeight: 400,
                    display: "inline-grid",
                    verticalAlign: "bottom",
                  }}
                >
                  {rotatingWords.map((word, i) => (
                    <span
                      key={i}
                      aria-hidden="true"
                      style={{
                        gridArea: "1/1",
                        visibility: "hidden",
                        pointerEvents: "none",
                      }}
                    >
                      {word}
                    </span>
                  ))}
                  <span
                    style={{
                      gridArea: "1/1",
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <RotatingText
                      texts={rotatingWords}
                      rotationInterval={2200}
                      splitBy="characters"
                      staggerDuration={0.025}
                      staggerFrom="first"
                      transition={{
                        type: "spring",
                        damping: 28,
                        stiffness: 280,
                      }}
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-110%", opacity: 0 }}
                      mainClassName="hero-rotating-text"
                    />
                  </span>
                </em>{" "}
                {translations("heading2post")}
              </span>
              <span style={{ display: "block" }}>
                {translations("heading3")}
              </span>
            </h1>
          </Reveal>

          <Reveal immediate delay={160}>
            <p
              style={{
                fontSize: "clamp(15px, 2.5vw, 18px)",
                lineHeight: 1.65,
                color: "var(--cv-text-mid)",
                maxWidth: "480px",
                margin: 0,
              }}
            >
              {translations("body")}
            </p>
          </Reveal>

          <HeroCta />
        </div>

        {/* Right column */}
        <Reveal immediate delay={200}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <HeroVideo src={SHOWCASE_VIDEO_SRC} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
