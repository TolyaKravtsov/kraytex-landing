"use client";

import { useRef, useState } from "react";
import { useAnimationLoop } from "./logoLoopHooks";
import { useLogoDimensions } from "./useLogoDimensions";
import { LogoLoopItem } from "./LogoLoopItem";
import type { LogoItem } from "./LogoLoopItem";
import "./LogoLoop.css";

export type { ImageLogoItem, NodeLogoItem, LogoItem } from "./LogoLoopItem";

const toCss = (value: number | string | undefined) =>
  typeof value === "number" ? `${value}px` : (value ?? undefined);

interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number;
  direction?: "left" | "right" | "up" | "down";
  width?: number | string;
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  hoverSpeed?: number;
  fadeOut?: boolean;
  fadeOutColor?: string;
  scaleOnHover?: boolean;
  renderItem?: (item: LogoItem, key: string) => React.ReactNode;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function LogoLoop({
  logos,
  speed = 120,
  direction = "left",
  width = "100%",
  logoHeight = 28,
  gap = 32,
  pauseOnHover,
  hoverSpeed,
  fadeOut = false,
  fadeOutColor,
  scaleOnHover = false,
  renderItem,
  ariaLabel = "Logo loop",
  className,
  style,
}: LogoLoopProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const seqRef = useRef<HTMLUListElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const isVertical = direction === "up" || direction === "down";
  const effectiveHoverSpeed =
    hoverSpeed !== undefined
      ? hoverSpeed
      : pauseOnHover === false
        ? undefined
        : 0;
  const magnitude = Math.abs(speed);
  const dirMultiplier = isVertical
    ? direction === "up"
      ? 1
      : -1
    : direction === "left"
      ? 1
      : -1;
  const targetVelocity = magnitude * dirMultiplier * (speed < 0 ? -1 : 1);

  const { seqWidth, seqHeight, copyCount } = useLogoDimensions(
    containerRef,
    seqRef,
    logos,
    gap,
    logoHeight,
    isVertical,
  );

  useAnimationLoop(
    trackRef,
    targetVelocity,
    seqWidth,
    seqHeight,
    isHovered,
    effectiveHoverSpeed,
    isVertical,
  );

  const cssVars = {
    "--logoloop-gap": `${gap}px`,
    "--logoloop-logoHeight": `${logoHeight}px`,
    ...(fadeOutColor && { "--logoloop-fadeColor": fadeOutColor }),
  };
  const rootClass = [
    "logoloop",
    isVertical ? "logoloop--vertical" : "logoloop--horizontal",
    fadeOut && "logoloop--fade",
    scaleOnHover && "logoloop--scale-hover",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const containerStyle = {
    width: isVertical
      ? toCss(width) === "100%"
        ? undefined
        : toCss(width)
      : (toCss(width) ?? "100%"),
    ...cssVars,
    ...style,
  } as React.CSSProperties;

  const logoLists = Array.from({ length: copyCount }, (_, copyIndex) => (
    <ul
      className="logoloop__list"
      key={`copy-${copyIndex}`}
      role="list"
      aria-hidden={copyIndex > 0}
      ref={copyIndex === 0 ? seqRef : undefined}
    >
      {logos.map((item, itemIndex) => (
        <LogoLoopItem
          key={`${copyIndex}-${itemIndex}`}
          item={item}
          itemKey={`${copyIndex}-${itemIndex}`}
          renderItem={renderItem}
        />
      ))}
    </ul>
  ));

  return (
    <div
      ref={containerRef}
      className={rootClass}
      style={containerStyle}
      role="region"
      aria-label={ariaLabel}
    >
      <div
        className="logoloop__track"
        ref={trackRef}
        onMouseEnter={() =>
          effectiveHoverSpeed !== undefined && setIsHovered(true)
        }
        onMouseLeave={() =>
          effectiveHoverSpeed !== undefined && setIsHovered(false)
        }
      >
        {logoLists}
      </div>
    </div>
  );
}
