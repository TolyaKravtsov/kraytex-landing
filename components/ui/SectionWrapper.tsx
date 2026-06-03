type SectionWrapperProps = {
  id?: string;
  children: React.ReactNode;
  alt?: boolean;
  dark?: boolean;
  className?: string;
};

export function SectionWrapper({
  id,
  children,
  alt = false,
  dark = false,
  className = "",
}: SectionWrapperProps) {
  const backgroundColor = dark
    ? "var(--cv-panel-bg)"
    : alt
      ? "var(--cv-bg-alt)"
      : "var(--cv-bg)";

  return (
    <section id={id} style={{ backgroundColor }} className={className}>
      <div
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "clamp(22px, 5vw, 80px)",
          paddingRight: "clamp(22px, 5vw, 80px)",
          paddingTop: "clamp(78px, 9vw, 132px)",
          paddingBottom: "clamp(78px, 9vw, 132px)",
        }}
      >
        {children}
      </div>
    </section>
  );
}
