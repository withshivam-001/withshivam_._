"use client"; // ✅ Add this line at the very top

import React from "react";
import dynamic from "next/dynamic";
import { FeaturesSectionDemo } from "@/components/FeatureSections";
import ScrollFloat from "../Component/ScrollFloat";


export const metadata = {
  title: "Projects | Shivam - Web Development & UI Design Work",
  description:
    "Showcase of professional projects built with Next.js, React, Figma, and modern frontend tools. View my best web development and UI/UX design work.",
  keywords: [
    "web development projects",
    "ui design projects",
    "nextjs projects",
    "react projects",
    "portfolio projects",
    "shivam projects"
  ],
};


// You can safely import it directly now — no need for ssr:false
const BlurText = dynamic(() => import("../Component/Blurtext"));

export default function ProjectsPage() {
  const handleAnimationComplete = () => {
    console.log("Blur animation finished");
  };

  return (
    <div className="mt-10 text-centre flex flex-col items-center justify-center bg-transparent">
      <FeaturesSectionDemo />
      <BlurText
        text="Hi, I'm Shivam — Let's build something amazing."
        className="text-2xl md:text-6xl font-bold text-center ml-3.5"
        animateBy="words"
        direction="top"
        delay={150}
        onAnimationComplete={handleAnimationComplete}
      />
      <ScrollFloat
        animationDuration={1}
        ease="back.inOut(2)"
        scrollStart="center bottom+=50%"
        scrollEnd="bottom bottom-=40%"
        stagger={0.03}
      >
        React Bits
      </ScrollFloat>
    </div>
  );
}
