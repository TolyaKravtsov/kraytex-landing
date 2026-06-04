"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TrueFocus } from "@/components/TrueFocus";
import { IntroCta } from "./IntroCta";
import { ScanlineVideo } from "./ScanlineVideo";

export function IntroSection() {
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
          display: "flex",
          flexDirection: "column",
          gap: "40px",
        }}
      >
        <Reveal immediate delay={0}>
          <Eyebrow>{translations("eyebrow")}</Eyebrow>
        </Reveal>

        {/* Two-column: text + lemon vertical demo */}
        <div
          className="flex flex-col md:flex-row md:items-start"
          style={{ gap: "clamp(24px, 4vw, 56px)" }}
        >
          {/* Left: heading, body, CTA */}
          <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "28px" }}>
            <Reveal immediate delay={80}>
              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 300,
                  lineHeight: 1.04,
                  letterSpacing: "-0.02em",
                  color: "var(--cv-text)",
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0",
                }}
              >
                <span style={{ fontSize: "clamp(28px, 5vw, 72px)", display: "block" }}>
                  {translations("heading1")}
                </span>
                <span style={{ fontSize: "clamp(28px, 5vw, 72px)", display: "block" }}>
                  {translations("heading2pre")}
                </span>
                <em
                  style={{
                    fontStyle: "italic",
                    color: "var(--cv-accent)",
                    fontWeight: 400,
                    fontSize: "clamp(32px, 5.5vw, 80px)",
                    display: "block",
                    marginTop: "8px",
                  }}
                >
                  <TrueFocus
                    sentence={rotatingWords.join(" ")}
                    borderColor="var(--cv-accent)"
                    glowColor="var(--cv-accent)"
                    blurAmount={4}
                    animationDuration={0.6}
                    pauseBetweenAnimations={1.8}
                  />
                </em>
              </h1>
            </Reveal>

            <Reveal immediate delay={160}>
              <p
                style={{
                  fontSize: "clamp(15px, 2.5vw, 18px)",
                  lineHeight: 1.65,
                  color: "var(--cv-text-mid)",
                  maxWidth: "540px",
                  margin: 0,
                }}
              >
                {translations("body")}
              </p>
            </Reveal>

            <IntroCta />
          </div>

          {/* Right: lemon vertical product demo.
              Explicit sizing div stops Reveal's width:100% from eating the flex row. */}
          <div
            className="self-center md:self-start"
            style={{ width: "clamp(200px, 28vw, 340px)", flexShrink: 0 }}
          >
            <Reveal immediate delay={200}>
              <ScanlineVideo
                src="/demo/demo-lemon.mp4"
                poster="/demo/demo-lemon-poster.jpg"
                aspectRatio="9/16"
              />
            </Reveal>
          </div>
        </div>

      </div>
    </section>
  );
}
