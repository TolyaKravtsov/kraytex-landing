"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/lib/navigation";
import { routing } from "@/i18n/routing";
import { useRef, useState, useEffect } from "react";

const localeConfig: Record<
  string,
  { flag: string; nativeName: string; code: string }
> = {
  en: { flag: "🇬🇧", nativeName: "English", code: "EN" },
  es: { flag: "🇪🇸", nativeName: "Español", code: "ES" },
  de: { flag: "🇩🇪", nativeName: "Deutsch", code: "DE" },
  uk: { flag: "🇺🇦", nativeName: "Українська", code: "UK" },
  ru: { flag: "🇷🇺", nativeName: "Русский", code: "RU" },
  pl: { flag: "🇵🇱", nativeName: "Polski", code: "PL" },
};

export function LocaleSwitcher() {
  const currentLocale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleLocaleChange(nextLocale: string) {
    router.replace(pathname, { locale: nextLocale });
    setIsOpen(false);
  }

  const currentConfig = localeConfig[currentLocale];

  return (
    <div ref={containerRef} style={{ position: "relative" }}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "5px",
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "0.06em",
          color: "var(--cv-text)",
          background: "none",
          border: "1px solid var(--cv-border)",
          cursor: "pointer",
          padding: "4px 8px",
          textTransform: "uppercase",
          transition: "opacity 0.15s",
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select language"
      >
        <span style={{ fontSize: "13px", lineHeight: 1 }}>
          {currentConfig.flag}
        </span>
        <span>{currentConfig.code}</span>
        <span style={{ fontSize: "8px", opacity: 0.5, marginLeft: "2px" }}>
          {isOpen ? "▲" : "▼"}
        </span>
      </button>

      {isOpen && (
        <div
          role="listbox"
          style={{
            position: "absolute",
            top: "calc(100% + 4px)",
            right: 0,
            background: "var(--cv-bg)",
            border: "1px solid var(--cv-border)",
            minWidth: "152px",
            zIndex: 200,
            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
          }}
        >
          {routing.locales.map((locale) => {
            const config = localeConfig[locale];
            const isActive = locale === currentLocale;
            return (
              <button
                key={locale}
                role="option"
                aria-selected={isActive}
                onClick={() => handleLocaleChange(locale)}
                disabled={isActive}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  width: "100%",
                  padding: "8px 12px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  fontWeight: isActive ? 600 : 400,
                  letterSpacing: "0.04em",
                  color: isActive ? "var(--cv-text)" : "var(--cv-text-mid)",
                  background: isActive ? "rgba(0,0,0,0.04)" : "none",
                  border: "none",
                  cursor: isActive ? "default" : "pointer",
                  textAlign: "left",
                  transition: "background 0.12s",
                }}
              >
                <span style={{ fontSize: "14px" }}>{config.flag}</span>
                <span>{config.nativeName}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
