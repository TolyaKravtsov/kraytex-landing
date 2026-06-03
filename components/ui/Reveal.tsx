"use client";

import React, { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

export function Reveal({
  children,
  delay = 0,
  immediate = false,
  className = "",
  style,
}: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (document.visibilityState === "visible") {
      document.documentElement.classList.add("cv-anim");
    }

    const safetyTimer = setTimeout(() => setIsVisible(true), 2600);

    if (immediate) {
      const animationTimer = setTimeout(() => setIsVisible(true), delay);
      return () => {
        clearTimeout(animationTimer);
        clearTimeout(safetyTimer);
      };
    }

    const observedElement = elementRef.current;
    if (!observedElement) {
      clearTimeout(safetyTimer);
      setIsVisible(true);
      return;
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];
        if (firstEntry.isIntersecting) {
          const revealTimer = setTimeout(() => setIsVisible(true), delay);
          intersectionObserver.disconnect();
          return () => clearTimeout(revealTimer);
        }
      },
      { threshold: 0.1 },
    );

    intersectionObserver.observe(observedElement);

    return () => {
      intersectionObserver.disconnect();
      clearTimeout(safetyTimer);
    };
  }, [delay, immediate]);

  const combinedClassName =
    `cv-reveal${isVisible ? " in" : ""} ${className}`.trim();

  return (
    <div
      ref={elementRef}
      className={combinedClassName}
      style={{ display: "grid", width: "100%", height: "100%", ...style }}
    >
      {children}
    </div>
  );
}
