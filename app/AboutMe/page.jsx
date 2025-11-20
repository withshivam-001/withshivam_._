import React from "react";
import TextHighlighter from "../Component/TextHighlight";
import { GlowingEffectDemo } from "../Component/GlowingEffect";
import { AppleCardsCarouselDemo } from "../Component/AppleCard";
import HomeAbout from "../Component/HomeHeroAbout";
import InfiniteTechScroll from "../Component/InfiniteTechScroll";
// import { FloatingDock } from "@/components/ui/floating-dock";

export const metadata = {
  title: "About Me | withshivam - Web Developer & UI/UX Designer",
  description:
    "Learn more about Shivam — a passionate Web Developer and UI/UX Designer skilled in Next.js, React, JavaScript, and Figma. Discover my journey, skills, and experience.",
  keywords: [
    "about web developer",
    "about ui ux designer",
    "about shivam",
    "frontend developer journey",
    "nextjs developer portfolio"
  ],
};


const AboutMe = () => {
  return (
    <>
      {/* <HomeAbout /> */}
      {/* <FloatingDock /> */}
      {/* <div className="flex items-center justify-center text-center min-h-[200px] px-6 py-">
        <GlowingEffectDemo />
      </div> */}
      <div className="flex items-center justify-center text-center min-h-[200px]">
        <AppleCardsCarouselDemo />
      </div>
      <h2
        className="
    text-center 
    uppercase 
    font-semibold 
    mb-4
    font-montserrat

    tracking-[0.6em]         /* mobile */
    sm:tracking-[0.8em]       /* tablet */
    md:tracking-[1em]         /* medium screens */
    lg:tracking-[1.2em]       /* large screens */

    text-[10px]
    sm:text-[12px]
    md:text-[14px]
    lg:text-[16px]
  "
      >
        trusted by developers at
      </h2>

      {/* <InfiniteTechScroll /> */}
    </>
  );
};

export default AboutMe;
