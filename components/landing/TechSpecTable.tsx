"use client";

import { useTranslations } from "next-intl";

const SPEC_KEYS = ["arch", "deploy", "uptime", "compliance"] as const;

export function TechSpecTable() {
  const translations = useTranslations("Tech");

  return (
    <div
      style={{
        borderTop: "1px solid var(--cv-panel-border)",
        marginTop: "8px",
      }}
    >
      {SPEC_KEYS.map((specKey) => (
        <div
          key={specKey}
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(80px, 140px) 1fr",
            gap: "16px",
            padding: "12px 0",
            borderBottom: "1px solid var(--cv-panel-border)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.1em",
              color: "var(--cv-panel-faint)",
            }}
          >
            {translations(`specs.${specKey}.key`)}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: 500,
              color: "var(--cv-panel-text)",
            }}
          >
            {translations(`specs.${specKey}.value`)}
          </span>
        </div>
      ))}
    </div>
  );
}
