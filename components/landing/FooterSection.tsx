import { getTranslations } from "next-intl/server";
import { FooterNav } from "./FooterNav";

export async function FooterSection() {
  const translations = await getTranslations("Footer");

  return (
    <footer style={{ background: "var(--cv-panel-bg)" }}>
      <div
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "clamp(22px, 5vw, 80px)",
          paddingRight: "clamp(22px, 5vw, 80px)",
          paddingTop: "clamp(60px, 7vw, 96px)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
            gap: "clamp(32px, 4vw, 60px)",
            paddingBottom: "clamp(48px, 6vw, 80px)",
          }}
        >
          <div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "9px",
                  height: "9px",
                  border: "2px solid var(--cv-panel-accent)",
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
                  color: "var(--cv-panel-text)",
                }}
              >
                KRAYTEX
              </span>
            </div>
            <p
              style={{
                fontSize: "12px",
                lineHeight: 1.65,
                color: "var(--cv-panel-mid)",
                margin: 0,
                maxWidth: "220px",
              }}
            >
              {translations("tagline")}
            </p>
          </div>
          <FooterNav />
        </div>

        <div
          style={{
            borderTop: "1px solid var(--cv-panel-border)",
            paddingTop: "20px",
            paddingBottom: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              letterSpacing: "0.08em",
              color: "var(--cv-panel-faint)",
            }}
          >
            {translations("copyright")}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              letterSpacing: "0.08em",
              color: "var(--cv-panel-faint)",
            }}
          >
            {translations("legal")}
          </span>
        </div>
      </div>
    </footer>
  );
}
