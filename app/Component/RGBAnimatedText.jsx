"use client";
import React from "react";
import dynamic from "next/dynamic";

// FlipWords import (same as Hero section)
const FlipWords = dynamic(
  () => import("../../components/ui/flip-words").then((m) => m.FlipWords),
  { ssr: false }
);

export default function RGBAnimatedText() {
  return (
    <div
      className="
        absolute
        z-20
        flex
        items-start
        gap-3

        /* 📱 MOBILE */
        left-4
        bottom-30

        /* 💻 DESKTOP */
        sm:left-auto
        sm:bottom-auto
        sm:right-15
        sm:top-[30%]
        sm:-translate-y-1/2
      "
    >
      {/* 🔹 CURVED ARROW (DESKTOP ONLY) */}
      <svg
        className="hidden sm:block"
        width="110"
        height="70"
        viewBox="0 0 110 70"
        fill="none"
      >
        <path
          d="M0 35 C 35 10, 70 10, 110 35"
          stroke="url(#grad)"
          strokeWidth="2"
          fill="none"
        />
        <defs>
          <linearGradient id="grad" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>

      {/* 🔹 TEXT BLOCK */}
      <div className="w-[300px] sm:w-[360px]">
        <h1
          className="
            text-5xl
            sm:text-6xl
            font-bold
            bg-gradient-to-r
            from-cyan-400
            via-blue-500
            to-purple-500
            bg-[length:300%_300%]
            bg-clip-text
            text-transparent
            animate-rgb
          "
        >
          <FlipWords
            words={[
              "Web Designer",
              "Frontend Developer",
              "UI / UX Designer",
              "Creative Coder",
              "Creative Coder & Designer",
            ]}
            className="font-bold text-[rgb(99,102,241)]"
          />
        </h1>

        <p className="mt-2 sm:mt-4 text-sm sm:text-lg leading-relaxed text-gray-600 dark:text-gray-300">
          I’m a UI/UX designer and web developer crafting visually engaging, intuitive, and scalable digital products for the modern web.
        </p>
      </div>
    </div>
  );
}
