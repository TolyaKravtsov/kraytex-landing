"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const SOLUTION_KEYS = ["1", "2", "3", "4", "5", "6"] as const;

export function SolutionsSection() {
  const translations = useTranslations("Solutions");

  return (
    <SectionWrapper id="solutions">
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          gap: "clamp(40px, 5vw, 80px)",
          alignItems: "start",
        }}
      >
        {/* Left: header */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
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
              }}
            >
              {translations("body")}
            </p>
          </Reveal>
        </div>

        {/* Right: solution rows */}
        <div
          style={{
            borderTop: "1px solid var(--cv-border)",
          }}
        >
          {SOLUTION_KEYS.map((solutionKey, solutionIndex) => (
            <Reveal key={solutionKey} delay={solutionIndex * 60}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "40px 1fr",
                  gap: "16px",
                  padding: "20px 0",
                  borderBottom: "1px solid var(--cv-border)",
                  cursor: "default",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(event) => {
                  (event.currentTarget as HTMLDivElement).style.background =
                    "rgba(31, 79, 208, 0.04)";
                }}
                onMouseLeave={(event) => {
                  (event.currentTarget as HTMLDivElement).style.background =
                    "transparent";
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--cv-accent)",
                    paddingTop: "3px",
                  }}
                >
                  {translations(`items.${solutionKey}.num`)}
                </span>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(18px, 2vw, 24px)",
                      fontWeight: 400,
                      color: "var(--cv-text)",
                      marginBottom: "6px",
                    }}
                  >
                    {translations(`items.${solutionKey}.title`)}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      lineHeight: 1.6,
                      color: "var(--cv-text-mid)",
                    }}
                  >
                    {translations(`items.${solutionKey}.desc`)}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
