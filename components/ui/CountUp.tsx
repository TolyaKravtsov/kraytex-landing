"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  style?: React.CSSProperties;
};

const easeOutExpo = (progress: number) =>
  progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

export function CountUp({
  from = 0,
  to,
  prefix = "",
  suffix = "",
  duration = 2000,
  style,
}: CountUpProps) {
  const [count, setCount] = useState(from);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number>(null);
  const startRef = useRef<number | null>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          observer.disconnect();

          const animate = (timestamp: number) => {
            if (startRef.current === null) startRef.current = timestamp;
            const elapsed = timestamp - startRef.current;
            const progress = Math.min(elapsed / duration, 1);
            setCount(Math.round(from + easeOutExpo(progress) * (to - from)));
            if (progress < 1) {
              rafRef.current = requestAnimationFrame(animate);
            }
          };

          rafRef.current = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [from, to, duration]);

  return (
    /* Outer span is sized by the invisible ghost (final value), preventing layout shift */
    <span
      ref={wrapperRef}
      style={{ position: "relative", display: "inline-block", ...style }}
    >
      <span
        style={{ visibility: "hidden", userSelect: "none" }}
        aria-hidden="true"
      >
        {prefix}
        {to}
        {suffix}
      </span>
      <span style={{ position: "absolute", inset: 0 }}>
        {prefix}
        {count}
        {suffix}
      </span>
    </span>
  );
}
