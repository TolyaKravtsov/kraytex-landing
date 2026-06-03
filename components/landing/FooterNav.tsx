import { getTranslations } from "next-intl/server";

const columnTitleStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "10px",
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "var(--cv-panel-faint)",
  marginBottom: "16px",
};

const linkStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "12px",
  color: "var(--cv-panel-mid)",
  textDecoration: "none",
  letterSpacing: "0.04em",
  display: "block",
  lineHeight: 2,
};

export async function FooterNav() {
  const translations = await getTranslations("Footer");

  const solutionKeys = [
    "defect",
    "inspection",
    "tracking",
    "analytics",
  ] as const;
  const companyKeys = ["about", "research", "careers", "press"] as const;
  const connectKeys = ["email", "linkedin", "github", "phone"] as const;

  return (
    <>
      <div>
        <div style={columnTitleStyle}>{translations("solutionsTitle")}</div>
        {solutionKeys.map((key) => (
          <a key={key} href="#solutions" style={linkStyle}>
            {translations(`solutionsLinks.${key}`)}
          </a>
        ))}
      </div>
      <div>
        <div style={columnTitleStyle}>{translations("companyTitle")}</div>
        {companyKeys.map((key) => (
          <a key={key} href="#" style={linkStyle}>
            {translations(`companyLinks.${key}`)}
          </a>
        ))}
      </div>
      <div>
        <div style={columnTitleStyle}>{translations("connectTitle")}</div>
        {connectKeys.map((key) => (
          <a
            key={key}
            href={
              key === "email"
                ? `mailto:${translations("connectLinks.email")}`
                : "#"
            }
            style={linkStyle}
          >
            {translations(`connectLinks.${key}`)}
          </a>
        ))}
      </div>
    </>
  );
}
