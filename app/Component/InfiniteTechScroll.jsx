"use client";
import React from "react";
import {
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiVuedotjs,
  SiTypescript,
  SiJavascript,
  SiSvelte,
  SiFramer,
  SiVite,
  SiFigma,
  SiGithub,
  SiFirebase,
  SiMongodb,
  SiNodedotjs,
  SiExpress,
  SaMysql,
  SiPostgresql,
  SiPython,
  SiFlutter,
  SiHtml5,
  SiCss3,
  SiMysql
} from "react-icons/si";

/* -----------------------------------------
   TECH ICONS
------------------------------------------ */
const techItems = [
  { icon: SiHtml5, name: "HTML" },
  { icon: SiCss3, name: "CSS" },
  { icon: SiJavascript, name: "JavaScript" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: SiReact, name: "React" },
  { icon: SiNextdotjs, name: "Next.js" },
  { icon: SiTailwindcss, name: "Tailwind" },
  { icon: SiVuedotjs, name: "Vue.js" },
  { icon: SiSvelte, name: "Svelte" },
  { icon: SiFramer, name: "Framer" },
  { icon: SiVite, name: "Vite" },
  { icon: SiFlutter, name: "Flutter" },
  { icon: SiNodedotjs, name: "Node.js" },
  { icon: SiExpress, name: "Express" },
  { icon: SiMongodb, name: "MongoDB" },
  { icon: SiMysql, name: "MySQL" },
  { icon: SiPostgresql, name: "PostgreSQL" },
  { icon: SiFirebase, name: "Firebase" },
  { icon: SiFigma, name: "Figma" },
  { icon: SiGithub, name: "GitHub" },
];

const InfiniteTechScroll = () => {
  return (
    <div
      className="
        relative w-full overflow-hidden py-6
        bg-transparent text-black                      /* Light mode */
        dark:bg-transparent dark:text-white           /* Dark mode */
      "
      style={{ "--gap": "90px" }}
    >
    <h2
            className="
    text-center 
    uppercase 
    font-semibold 
    mb-4
    py-6
    sm:py-10
    font-montserrat
    text-black
    dark:text-white
    tracking-[0.6em]         /* mobile */
    sm:tracking-[0.8em]       /* tablet */
    md:tracking-[1em]         /* medium screens */
    lg:tracking-[1.2em]       /* large screens */

    text-[10px]
    sm:text-[12px]
    md:text-[14px]
    lg:text-[12px]
  "
          >
            trusted by developers at
          </h2>
      {/* Fade Left */}
      <div
        className="
          absolute left-0 top-0 h-full w-40 pointer-events-none z-40
          bg-gradient-to-r 
          from-white to-transparent                /* Light */
          dark:from-black dark:to-transparent      /* Dark */
        "
      />

      {/* Fade Right */}
      <div
        className="
          absolute right-0 top-0 h-full w-40 pointer-events-none z-40
          bg-gradient-to-l 
          from-white to-transparent 
          dark:from-black dark:to-transparent
        "
      />

      {/* Scrolling row */}
      <div className="flex animate-scroll-left gap-[var(--gap)]">
        {[...techItems, ...techItems].map((item, i) => (
          <TechIcon key={i} item={item} />
        ))}
      </div>
    </div>
  );
};

const TechIcon = ({ item }) => {
  const IconComponent = item.icon;

  return (
    <div className="flex items-center gap-3 sm:gap-3 shrink-0 group cursor-pointer">
      <IconComponent
        className="
          text-3xl sm:text-4xl
          text-black dark:text-white               /* Theme-based icon color */
          group-hover:scale-125 
          transition-transform duration-300
        "
      />
      <p
        className="
          text-base sm:text-xl font-medium
          text-black dark:text-white               /* Theme-based text color */
          transition
        "
      >
        {item.name}
      </p>
    </div>
  );
};

export default InfiniteTechScroll;
