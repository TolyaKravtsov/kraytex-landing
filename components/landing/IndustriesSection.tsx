"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const INDUSTRY_KEYS = ["1", "2", "3", "4", "5", "6"] as const;

export function IndustriesSection() {
  const translations = useTranslations("Industries");

  return (
    <SectionWrapper id="industries" alt>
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
              }}
            >
              {translations("heading")}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.65,
                color: "var(--cv-text-mid)",
                margin: 0,
                maxWidth: "520px",
              }}
            >
              {translations("body")}
            </p>
          </Reveal>
        </div>

        {/* Industries grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "1px",
            background: "var(--cv-border)",
          }}
        >
          {INDUSTRY_KEYS.map((industryKey, industryIndex) => (
            <Reveal key={industryKey} delay={industryIndex * 60}>
              <div
                style={{
                  background: "var(--cv-bg-alt)",
                  padding: "clamp(24px, 3vw, 36px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  transition: "background 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={(event) => {
                  (event.currentTarget as HTMLDivElement).style.background =
                    "var(--cv-bg)";
                }}
                onMouseLeave={(event) => {
                  (event.currentTarget as HTMLDivElement).style.background =
                    "var(--cv-bg-alt)";
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "var(--cv-accent)",
                    letterSpacing: "0.06em",
                  }}
                >
                  0{industryIndex + 1}
                </span>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(18px, 2vw, 22px)",
                    fontWeight: 400,
                    color: "var(--cv-text)",
                    lineHeight: 1.2,
                  }}
                >
                  {translations(`items.${industryKey}.title`)}
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    lineHeight: 1.6,
                    color: "var(--cv-text-mid)",
                  }}
                >
                  {translations(`items.${industryKey}.desc`)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
