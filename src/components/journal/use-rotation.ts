import { useEffect, useState } from "react";

export function useRotation(count: number, interval: number, step = 1) {
  const [offset, setOffset] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (count < 2 || hovered || focused) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!document.hidden && !motion.matches) {
        setOffset(previous => (previous + step) % count);
      }
    }, interval);
    return () => window.clearInterval(timer);
  }, [count, interval, step, hovered, focused]);

  return {
    offset,
    interaction: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onFocus: () => setFocused(true),
      onBlur: () => setFocused(false),
    },
  };
}
