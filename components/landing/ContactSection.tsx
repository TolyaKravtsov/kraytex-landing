"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  const translations = useTranslations("Contact");

  return (
    <SectionWrapper id="contact">
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
          gap: "clamp(40px, 6vw, 80px)",
          alignItems: "start",
        }}
      >
        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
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
              {translations("heading1")}{" "}
              <em
                style={{
                  fontStyle: "italic",
                  color: "var(--cv-accent)",
                  fontWeight: 400,
                }}
              >
                {translations("headingEm")}
              </em>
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
          <Reveal delay={200}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                borderTop: "1px solid var(--cv-border)",
                paddingTop: "20px",
              }}
            >
              <a
                href={`mailto:${translations("email")}`}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  color: "var(--cv-accent)",
                  textDecoration: "none",
                }}
              >
                {translations("email")}
              </a>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  color: "var(--cv-text-faint)",
                }}
              >
                {translations("phone")}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Right column: form */}
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </SectionWrapper>
  );
}
