"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TrueFocus } from "@/components/TrueFocus";
import { HeroCta } from "./HeroCta";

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
          display: "flex",
          flexDirection: "column",
          gap: "28px",
        }}
      >
        <Reveal immediate delay={0}>
          <Eyebrow>{translations("eyebrow")}</Eyebrow>
        </Reveal>

        <Reveal immediate delay={80}>
          <h1
            className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 300,
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              color: "var(--cv-text)",
              margin: 0,
            }}
          >
            <div className="flex-1">
              <span className="block" style={{ fontSize: "clamp(28px, 5vw, 72px)" }}>
                {translations("heading1")}
              </span>
              <span className="block" style={{ fontSize: "clamp(28px, 5vw, 72px)" }}>
                {translations("heading2pre")} {translations("heading2post")}
              </span>
            </div>
            <em
              className="flex-1"
              style={{
                fontStyle: "italic",
                color: "var(--cv-accent)",
                fontWeight: 400,
                fontSize: "clamp(36px, 6vw, 96px)",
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
              maxWidth: "640px",
              margin: 0,
            }}
          >
            {translations("body")}
          </p>
        </Reveal>

        <HeroCta />
      </div>
    </section>
  );
}
