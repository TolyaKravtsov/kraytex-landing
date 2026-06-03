"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { StarBorder } from "@/components/ui/StarBorder";

export function HeroCta() {
  const translations = useTranslations("Hero");

  return (
    <Reveal immediate delay={240}>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <a
          href="#solutions"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            background: "var(--cv-accent)",
            color: "var(--cv-on-accent)",
            textDecoration: "none",
            padding: "14px 24px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            borderRadius: "6px",
            transition: "opacity 0.15s",
            width: "210px",
            boxSizing: "border-box",
          }}
        >
          {translations("ctaPrimary")}
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 6h8M7 3l3 3-3 3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <StarBorder
          as="a"
          href="#contact"
          thickness={2}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            textDecoration: "none",
            width: "210px",
          }}
          innerStyle={{ padding: "11px 24px" }}
        >
          {translations("ctaSecondary")}
        </StarBorder>
      </div>
    </Reveal>
  );
}
