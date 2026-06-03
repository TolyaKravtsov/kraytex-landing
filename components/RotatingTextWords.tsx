"use client";

import { motion, Transition } from "motion/react";
import { calcStaggerDelay, WordElement } from "./rotatingTextUtils";

function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

interface RotatingTextWordsProps {
  elements: WordElement[];
  initial: { y?: string | number; opacity?: number };
  animate: { y?: string | number; opacity?: number };
  exit: { y?: string | number; opacity?: number };
  transition: Transition;
  staggerFrom: "first" | "last" | "center" | "random" | number;
  staggerDuration: number;
  splitLevelClassName?: string;
  elementLevelClassName?: string;
}

export function RotatingTextWords({
  elements,
  initial,
  animate,
  exit,
  transition,
  staggerFrom,
  staggerDuration,
  splitLevelClassName,
  elementLevelClassName,
}: RotatingTextWordsProps) {
  const totalChars = elements.reduce(
    (sum, wordObj) => sum + wordObj.characters.length,
    0,
  );

  return elements.map((wordObj, wordIndex) => {
    const previousCharsCount = elements
      .slice(0, wordIndex)
      .reduce((sum, wordObj) => sum + wordObj.characters.length, 0);

    return (
      <span
        key={wordIndex}
        className={cn("text-rotate-word", splitLevelClassName)}
      >
        {wordObj.characters.map((char, charIndex) => (
          <motion.span
            key={charIndex}
            initial={initial}
            animate={animate}
            exit={exit}
            transition={{
              ...transition,
              delay: calcStaggerDelay(
                previousCharsCount + charIndex,
                totalChars,
                staggerFrom,
                staggerDuration,
              ),
            }}
            className={cn("text-rotate-element", elementLevelClassName)}
          >
            {char}
          </motion.span>
        ))}
        {wordObj.needsSpace && <span className="text-rotate-space"> </span>}
      </span>
    );
  });
}
