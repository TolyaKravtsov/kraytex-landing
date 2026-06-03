export interface WordElement {
  characters: string[];
  needsSpace: boolean;
}

export function splitIntoCharacters(text: string): string[] {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (segment) => segment.segment);
  }
  return Array.from(text);
}

export function buildTextElements(
  currentText: string,
  splitBy: string,
): WordElement[] {
  if (splitBy === "characters") {
    const words = currentText.split(" ");
    return words.map((word, wordIndex) => ({
      characters: splitIntoCharacters(word),
      needsSpace: wordIndex !== words.length - 1,
    }));
  }
  if (splitBy === "words") {
    return currentText.split(" ").map((word, wordIndex, arr) => ({
      characters: [word],
      needsSpace: wordIndex !== arr.length - 1,
    }));
  }
  if (splitBy === "lines") {
    return currentText.split("\n").map((line, lineIndex, arr) => ({
      characters: [line],
      needsSpace: lineIndex !== arr.length - 1,
    }));
  }
  return currentText.split(splitBy).map((part, partIndex, arr) => ({
    characters: [part],
    needsSpace: partIndex !== arr.length - 1,
  }));
}

export function calcStaggerDelay(
  charIndex: number,
  totalChars: number,
  staggerFrom: "first" | "last" | "center" | "random" | number,
  staggerDuration: number,
): number {
  if (staggerFrom === "first") return charIndex * staggerDuration;
  if (staggerFrom === "last")
    return (totalChars - 1 - charIndex) * staggerDuration;
  if (staggerFrom === "center") {
    const center = Math.floor(totalChars / 2);
    return Math.abs(center - charIndex) * staggerDuration;
  }
  if (staggerFrom === "random") {
    const randomIndex = Math.floor(Math.random() * totalChars);
    return Math.abs(randomIndex - charIndex) * staggerDuration;
  }
  return Math.abs((staggerFrom as number) - charIndex) * staggerDuration;
}
