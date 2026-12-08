
import { useCallback, useState } from "react";

function normalizeIndex(index, length) {
  if (length <= 0 || !Number.isInteger(index)) return 0;

  return ((index % length) + length) % length;
}

export function useCarousel(length) {
  const count = Number.isInteger(length) && length > 0 ? length : 0;

  const [activeIndex, setActiveIndex] = useState(
    Math.floor(count / 2)
  );

  const active = normalizeIndex(activeIndex, count);

  const next = useCallback(() => {
    setActiveIndex((index) =>
      normalizeIndex(index + 1, count)
    );
  }, [count]);

  const prev = useCallback(() => {
    setActiveIndex((index) =>
      normalizeIndex(index - 1, count)
    );
  }, [count]);

  const goTo = useCallback((index) => {
    setActiveIndex(normalizeIndex(index, count));
  }, [count]);

  return { active, next, prev, goTo };
}

export function getCircularOffset(index, active, length) {
  if (!Number.isInteger(length) || length <= 0) return 0;

  let diff =
    normalizeIndex(index, length) -
    normalizeIndex(active, length);

  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;

  return diff;
}
