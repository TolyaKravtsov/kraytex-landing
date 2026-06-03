"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";

type StatCardProps = {
  statKey: string;
  countTo: number;
  prefix?: string;
  suffix?: string;
  revealDelay: number;
};

export function StatCard({
  statKey,
  countTo,
  prefix,
  suffix,
  revealDelay,
}: StatCardProps) {
  const translations = useTranslations("Stats");

  return (
    <Reveal delay={revealDelay}>
      <div
        style={{
          background: "var(--cv-bg-alt)",
          padding: "clamp(24px, 3vw, 36px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: "12px",
          height: "clamp(160px, 20vw, 240px)",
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
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <CountUp
            to={countTo}
            prefix={prefix}
            suffix={suffix}
            duration={1800}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(40px, 4vw, 64px)",
              fontWeight: 300,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              color: "var(--cv-text)",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(18px, 1.8vw, 28px)",
              fontWeight: 400,
              lineHeight: 1,
              color: "var(--cv-accent)",
            }}
          >
            {translations(`items.${statKey}.unit`)}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "var(--cv-accent)",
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
