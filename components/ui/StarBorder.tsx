"use client";

import "./StarBorder.css";
import React from "react";

type StarBorderProps<T extends React.ElementType = "button"> =
  React.ComponentPropsWithoutRef<T> & {
    as?: T;
    color?: string;
    speed?: string;
    thickness?: number;
    innerStyle?: React.CSSProperties;
  };

export function StarBorder<T extends React.ElementType = "button">({
  as,
  className = "",
  color = "#6f97ff",
  speed = "6s",
  thickness = 4,
  children,
  style,
  innerStyle,
  ...rest
}: StarBorderProps<T>) {
  const Component = (as ?? "button") as React.ElementType;

  return (
    <Component
      className={`star-border-container ${className}`.trim()}
      style={{
        "--sb-speed": speed,
        "--sb-radius": "6px",
        padding: `${thickness}px 0`,
        ...(style as React.CSSProperties),
      }}
      {...rest}
    >
      <div
        className="border-gradient-bottom"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
        }}
      />
      <div
        className="border-gradient-top"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
        }}
      />
      <div className="star-border-inner" style={innerStyle}>
        {children}
      </div>
    </Component>
  );
}
