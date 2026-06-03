"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { TechSpecTable } from "./TechSpecTable";
import { TechLogoStrip } from "./TechLogoStrip";

const TECH_POINT_KEYS = ["1", "2", "3", "4"] as const;

export function TechSection() {
  const translations = useTranslations("Tech");

  return (
    <SectionWrapper id="technology" dark>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "clamp(40px, 5vw, 64px)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "clamp(40px, 6vw, 80px)",
            alignItems: "start",
          }}
        >
          {/* Left column */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "28px" }}
          >
            <Reveal>
              <Eyebrow color="var(--cv-panel-faint)">
                {translations("eyebrow")}
              </Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(30px, 3.2vw, 48px)",
                  fontWeight: 300,
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                  color: "var(--cv-panel-text)",
                  margin: 0,
                }}
              >
                {translations("heading")}
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.65,
                  color: "var(--cv-panel-mid)",
                  margin: 0,
                }}
              >
                {translations("body")}
              </p>
            </Reveal>

            {/* Spec table */}
            <Reveal delay={200}>
              <TechSpecTable />
            </Reveal>
          </div>

          {/* Right column: 2x2 tech points */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
              gap: "1px",
              background: "var(--cv-panel-border)",
            }}
          >
            {TECH_POINT_KEYS.map((pointKey, pointIndex) => (
              <Reveal key={pointKey} delay={pointIndex * 80}>
                <div
                  style={{
                    background: "var(--cv-panel-bg)",
                    padding: "clamp(20px, 2.5vw, 32px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <div
                    style={{
                      width: "12px",
                      height: "12px",
                      border: "1.5px solid var(--cv-panel-accent)",
                      transform: "rotate(45deg)",
                    }}
                  />
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "18px",
                      fontWeight: 400,
                      color: "var(--cv-panel-text)",
                      lineHeight: 1.25,
                    }}
                  >
                    {translations(`points.${pointKey}.title`)}
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.65,
                      color: "var(--cv-panel-mid)",
                    }}
                  >
                    {translations(`points.${pointKey}.desc`)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <TechLogoStrip />
      </div>
    </SectionWrapper>
  );
}
