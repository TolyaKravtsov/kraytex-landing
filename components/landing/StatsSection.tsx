"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { StatCard } from "./StatCard";

type StatData = {
  key: string;
  countTo?: number;
  staticValue?: string;
  prefix?: string;
  suffix?: string;
};

const STATS: StatData[] = [
  { key: "1", countTo: 5, prefix: "2–" },
  { key: "2", countTo: 10, prefix: "~" },
  { key: "3", staticValue: "24/7" },
  { key: "4", countTo: 100, suffix: "%" },
];

export function StatsSection() {
  const translations = useTranslations("Stats");

  return (
    <SectionWrapper id="impact" alt>
      <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
        {/* Header */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Reveal>
            <Eyebrow>{translations("eyebrow")}</Eyebrow>
          </Reveal>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "24px",
              flexWrap: "wrap",
            }}
          >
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
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--cv-text-faint)",
                }}
              >
                {translations("period")}
              </span>
            </Reveal>
          </div>
        </div>

        {/* Stats grid */}
        <div className="stats-grid" style={{ gap: "1px", background: "var(--cv-border)" }}>
          {STATS.map(({ key: statKey, countTo, staticValue, prefix, suffix }, statIndex) => (
            <StatCard
              key={statKey}
              statKey={statKey}
              countTo={countTo}
              staticValue={staticValue}
              prefix={prefix}
              suffix={suffix}
              revealDelay={statIndex * 80}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
