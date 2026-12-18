"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function WorkStack({ children }: { children: ReactNode }) {
  const stack = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = stack.current;
    const card = container?.firstElementChild;
    if (!container || !card) return;

    // Equal-height rows pin together only after the last action fits on screen.
    const observer = new ResizeObserver(([entry]) => {
      const height = entry.borderBoxSize?.[0]?.blockSize ?? card.getBoundingClientRect().height;
      container.style.setProperty("--card-height", height + "px");
    });
    observer.observe(card, { box: "border-box" });
    return () => observer.disconnect();
  }, []);

  return <div className="work-stack" ref={stack}>{children}</div>;
}
