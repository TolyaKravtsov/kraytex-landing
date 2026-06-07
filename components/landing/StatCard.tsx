"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";

type StatCardProps = {
  statKey: string;
  countTo?: number;
  staticValue?: string;
  prefix?: string;
  suffix?: string;
  revealDelay: number;
};

export function StatCard({ statKey, countTo, staticValue, prefix, suffix, revealDelay }: StatCardProps) {
  const translations = useTranslations("Stats");

  return (
    <Reveal delay={revealDelay}>
      <div
        style={{
          background: "var(--cv-bg-alt)",
          padding: "clamp(24px, 3vw, 36px)",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          height: "100%",
          boxSizing: "border-box",
          minHeight: "180px",
          transition: "background 0.2s",
          cursor: "default",
        }}
        onMouseEnter={event => {
          (event.currentTarget as HTMLDivElement).style.background = "var(--cv-bg)";
        }}
        onMouseLeave={event => {
          (event.currentTarget as HTMLDivElement).style.background = "var(--cv-bg-alt)";
        }}
      >
        {/* Number + unit row — always on one line */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "6px",
            flexWrap: "nowrap",
            overflow: "hidden",
          }}
        >
          {staticValue ? (
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(36px, 3.6vw, 56px)",
                fontWeight: 300,
                lineHeight: 1,
                letterSpacing: "-0.03em",
                color: "var(--cv-text)",
                flexShrink: 0,
              }}
            >
              {staticValue}
            </span>
          ) : (
            <CountUp
              to={countTo ?? 0}
              prefix={prefix}
              suffix={suffix}
              duration={1800}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(36px, 3.6vw, 56px)",
                fontWeight: 300,
                lineHeight: 1,
                letterSpacing: "-0.03em",
                color: "var(--cv-text)",
                flexShrink: 0,
              }}
            />
          )}
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(14px, 1.4vw, 22px)",
              fontWeight: 400,
              lineHeight: 1,
              color: "var(--cv-accent)",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {translations(`items.${statKey}.unit`)}
          </span>
        </div>

        {/* Label + description — always at the bottom */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "var(--cv-accent)",
              lineHeight: 1.4,
            }}
          >
            {translations(`items.${statKey}.label`)}
          </div>
          <div
            style={{
              fontSize: "13px",
              lineHeight: 1.6,
              color: "var(--cv-text-mid)",
            }}
          >
            {translations(`items.${statKey}.desc`)}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
