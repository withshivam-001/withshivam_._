"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <LazyMotion features={domAnimation}>
      <m.div initial={false} animate={reduced ? undefined : { y: [6, 0] }} transition={{ duration: 0.24, ease: "easeOut" }}>
        {children}
      </m.div>
    </LazyMotion>
  );
}
