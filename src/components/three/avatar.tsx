"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function Avatar({ src }: { src: string }) {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const portrait = stage.current;
    const hero = portrait?.closest<HTMLElement>(".hero-inner");
    if (!hero || !portrait) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !motion.matches) return;
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      portrait.style.setProperty("--portrait-x", x * 16 + "px");
      portrait.style.setProperty("--portrait-y", y * 10 + "px");
      hero.style.setProperty("--light-x", (x + .5) * 100 + "%");
      hero.style.setProperty("--light-y", (y + .5) * 100 + "%");
    };
    const reset = () => {
      portrait.style.removeProperty("--portrait-x");
      portrait.style.removeProperty("--portrait-y");
      hero.style.removeProperty("--light-x");
      hero.style.removeProperty("--light-y");
    };
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
      reset();
    };
  }, []);

  return (
    <div className="avatar-stage" ref={stage}>
      <div className="avatar-art">
        <Image
          unoptimized={!src.startsWith("/portfolio-media/")}
          src={src}
          alt="Portrait of Shivam"
          fill
          sizes="(max-width: 640px) 122vw, (max-width: 896px) 624px, (max-width: 1450px) 72vw, 1056px"
          preload
        />
      </div>
    </div>
  );
}
