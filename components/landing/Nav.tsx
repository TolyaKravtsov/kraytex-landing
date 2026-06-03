"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { LocaleSwitcher } from "./LocaleSwitcher";

export function Nav() {
  const translations = useTranslations("Nav");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { key: "solutions" as const, href: "#solutions" },
    { key: "impact" as const, href: "#impact" },
    { key: "industries" as const, href: "#industries" },
    { key: "technology" as const, href: "#technology" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: "68px",
        display: "flex",
        alignItems: "center",
        background: isScrolled ? "rgba(243, 242, 236, 0.88)" : "transparent",
        backdropFilter: isScrolled ? "blur(12px)" : "none",
        borderBottom: isScrolled ? "1px solid var(--cv-border)" : "1px solid transparent",
        transition: "background 0.3s, border-color 0.3s, backdrop-filter 0.3s",
        paddingLeft: "clamp(22px, 5vw, 80px)",
        paddingRight: "clamp(22px, 5vw, 80px)",
      }}
    >
      <div
        style={{
          maxWidth: "1240px",
          width: "100%",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            color: "var(--cv-text)",
          }}
        >
          <div
            style={{
              width: "9px",
              height: "9px",
              border: "2px solid var(--cv-accent)",
              transform: "rotate(45deg)",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontWeight: 600,
              fontSize: "13px",
              letterSpacing: "0.12em",
              color: "var(--cv-text)",
            }}
          >
            {translations("brand")}
          </span>
        </a>

        {/* Links */}
        <div className="hidden md:flex" style={{ marginLeft: "auto", gap: "36px", alignItems: "center" }}>
          {navLinks.map(navLink => (
            <a
              key={navLink.key}
              href={navLink.href}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.06em",
                color: "var(--cv-text-mid)",
                textDecoration: "none",
                textTransform: "uppercase",
              }}
            >
              {translations(`links.${navLink.key}`)}
            </a>
          ))}

          <LocaleSwitcher />

          {/* CTA */}
          <a
            href="#contact"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              background: "var(--cv-accent)",
              color: "var(--cv-on-accent)",
              textDecoration: "none",
              padding: "8px 18px",
              transition: "opacity 0.15s",
            }}
          >
            {translations("cta")}
          </a>
        </div>

        {/* Mobile: locale switcher + CTA */}
        <div className="flex md:hidden" style={{ marginLeft: "auto", alignItems: "center", gap: "10px" }}>
          <LocaleSwitcher />
          <a
            href="#contact"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              background: "var(--cv-accent)",
              color: "var(--cv-on-accent)",
              textDecoration: "none",
              padding: "7px 14px",
            }}
          >
            {translations("cta")}
          </a>
        </div>
      </div>
    </nav>
  );
}
