import { useState, RefObject } from "react";
import { useResizeObserver, useImageLoader } from "./logoLoopHooks";

const MIN_COPIES = 2;
const COPY_HEADROOM = 2;

export function useLogoDimensions(
  containerRef: RefObject<HTMLDivElement | null>,
  seqRef: RefObject<HTMLUListElement | null>,
  logos: unknown[],
  gap: number,
  logoHeight: number,
  isVertical: boolean,
): { seqWidth: number; seqHeight: number; copyCount: number } {
  const [seqWidth, setSeqWidth] = useState(0);
  const [seqHeight, setSeqHeight] = useState(0);
  const [copyCount, setCopyCount] = useState(MIN_COPIES);

  function updateDimensions() {
    const containerWidth = containerRef.current?.clientWidth ?? 0;
    const rect = seqRef.current?.getBoundingClientRect?.();
    if (isVertical) {
      const parentHeight =
        containerRef.current?.parentElement?.clientHeight ?? 0;
      if (containerRef.current && parentHeight > 0)
        containerRef.current.style.height = `${Math.ceil(parentHeight)}px`;
      if (rect && rect.height > 0) {
        setSeqHeight(Math.ceil(rect.height));
        setCopyCount(
          Math.max(
            MIN_COPIES,
            Math.ceil(
              (containerRef.current?.clientHeight ?? parentHeight) /
                rect.height,
            ) + COPY_HEADROOM,
          ),
        );
      }
    } else if (rect && rect.width > 0) {
      setSeqWidth(Math.ceil(rect.width));
      setCopyCount(
        Math.max(
          MIN_COPIES,
          Math.ceil(containerWidth / rect.width) + COPY_HEADROOM,
        ),
      );
    }
  }

  useResizeObserver(
    updateDimensions,
    [containerRef, seqRef],
    [logos, gap, logoHeight, isVertical],
  );
  useImageLoader(seqRef, updateDimensions, [
    logos,
    gap,
    logoHeight,
    isVertical,
  ]);

  return { seqWidth, seqHeight, copyCount };
}
