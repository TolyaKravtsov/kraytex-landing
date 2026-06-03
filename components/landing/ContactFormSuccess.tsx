"use client";

import { useTranslations } from "next-intl";

export function ContactFormSuccess() {
  const translations = useTranslations("Contact");

  return (
    <div
      style={{
        padding: "40px",
        border: "1px solid var(--cv-border)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "22px",
          fontWeight: 400,
          color: "var(--cv-text)",
        }}
      >
        {translations("successTitle")}
      </div>
      <div style={{ fontSize: "15px", color: "var(--cv-text-mid)" }}>
        {translations("successBody")}
      </div>
    </div>
  );
}
