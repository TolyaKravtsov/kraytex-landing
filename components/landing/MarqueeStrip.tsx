import { getTranslations } from "next-intl/server";

export async function MarqueeStrip() {
  const translations = await getTranslations("Marquee");
  const industries = translations.raw("industries") as string[];
  const doubledIndustries = [...industries, ...industries];

  return (
    <div
      style={{
        background: "var(--cv-bg)",
        borderTop: "1px solid var(--cv-border)",
        borderBottom: "1px solid var(--cv-border)",
        overflow: "hidden",
        maskImage:
          "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div
        style={{
          display: "flex",
          animation: "cv-marquee 38s linear infinite",
          whiteSpace: "nowrap",
          width: "max-content",
        }}
      >
        {doubledIndustries.map((industryName, industryIndex) => (
          <span
            key={industryIndex}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "16px",
              padding: "14px 20px",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--cv-text-faint)",
            }}
          >
            {industryName}
            <span
              style={{
                display: "inline-block",
                width: "6px",
                height: "6px",
                border: "1px solid var(--cv-border-strong)",
                transform: "rotate(45deg)",
                flexShrink: 0,
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
