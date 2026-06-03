"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const STEP_KEYS = ["1", "2", "3", "4"] as const;

export function HowItWorksSection() {
  const translations = useTranslations("Process");

  return (
    <SectionWrapper>
      <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
        {/* Header */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Reveal>
            <Eyebrow>{translations("eyebrow")}</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(34px, 3.8vw, 56px)",
                fontWeight: 300,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "var(--cv-text)",
                margin: 0,
                maxWidth: "600px",
              }}
            >
              {translations("heading")}
            </h2>
          </Reveal>
        </div>

        {/* Steps grid — gap=1px on bg=border creates hairline separators */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
            gap: "1px",
            background: "var(--cv-border)",
          }}
        >
          {STEP_KEYS.map((stepKey, stepIndex) => (
            <Reveal key={stepKey} delay={stepIndex * 80}>
              <div
                style={{
                  background: "var(--cv-bg)",
                  padding: "clamp(24px, 3vw, 40px)",
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  minHeight: "clamp(160px, 18vw, 220px)",
                }}
              >
                {/* Step number */}
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    color: "var(--cv-accent)",
                    textTransform: "uppercase",
                  }}
                >
                  0{stepIndex + 1}
                </span>

                {/* Diamond icon */}
                <div
                  style={{
                    position: "absolute",
                    top: "clamp(24px, 3vw, 40px)",
                    right: "clamp(24px, 3vw, 40px)",
                    width: "12px",
                    height: "12px",
                    border: "1.5px solid var(--cv-border-strong)",
                    transform: "rotate(45deg)",
                  }}
                />

                {/* Title */}
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "24px",
                    fontWeight: 400,
                    lineHeight: 1.2,
                    color: "var(--cv-text)",
                    marginTop: "8px",
                  }}
                >
                  {translations(`items.${stepKey}.title`)}
                </div>

                {/* Description */}
                <div
                  style={{
                    fontSize: "14px",
                    lineHeight: 1.65,
                    color: "var(--cv-text-mid)",
                  }}
                >
                  {translations(`items.${stepKey}.desc`)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
