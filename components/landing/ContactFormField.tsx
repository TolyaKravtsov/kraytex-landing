"use client";

import type { ReactNode } from "react";

interface ContactFormFieldProps {
  errorMessage?: string;
  children: ReactNode;
}

const errorStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "#ef4444",
  marginTop: "4px",
  display: "block",
  fontFamily: "var(--font-mono)",
};

export function ContactFormField({
  errorMessage,
  children,
}: ContactFormFieldProps) {
  return (
    <div>
      {children}
      {errorMessage && <span style={errorStyle}>{errorMessage}</span>}
    </div>
  );
}

export const inputBaseStyle: React.CSSProperties = {
  width: "100%",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid var(--cv-border-strong)",
  outline: "none",
  padding: "10px 0",
  fontSize: "15px",
  color: "var(--cv-text)",
  fontFamily: "inherit",
  borderRadius: 0,
  transition: "border-color 0.15s",
};
