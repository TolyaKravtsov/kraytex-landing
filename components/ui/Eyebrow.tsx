type EyebrowProps = {
  children: React.ReactNode;
  color?: string;
  className?: string;
};

export function Eyebrow({ children, color, className = "" }: EyebrowProps) {
  return (
    <div
      className={`flex items-center gap-3 ${className}`}
      style={{
        fontFamily: "var(--font-mono)",
        color: color ?? "var(--cv-text-faint)",
      }}
    >
      <span
        style={{
          display: "block",
          width: "32px",
          height: "1px",
          background: color ?? "var(--cv-border-strong)",
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontSize: "11px",
          fontWeight: 500,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        {children}
      </span>
    </div>
  );
}
