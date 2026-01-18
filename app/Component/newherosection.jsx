"use client";

import Image from "next/image";
import { useTheme } from "next-themes";

export default function HeroSection() {
  const { theme } = useTheme();

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* <Image
        src={
          theme === "dark"
            ? "/images/BGBG.jpg"
            : "/images/BGBG.jpg"
        }
        alt="Hero background"
        fill
        priority
        className="object-cover object-bottom"
      /> */}
    </section>
  );
}
