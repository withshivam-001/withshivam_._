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
  SiMysql,
  SiPostgresql,
  SiPython,
  SiFlutter,
  SiHtml5,
  SiCss3,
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
  // { icon: SaPython, name: "Python" },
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
      className="relative w-full overflow-hidden bg-transparent dark:bg-transparent py-6"
      style={{ "--gap": "90px" }}
    >
      {/* Fade Left */}
      <div
        className="
    absolute left-0 top-0 h-full w-40 pointer-events-none z-40
    bg-gradient-to-r 
    from-white/100 to-transparent         /* Light theme */
    dark:from-black/80 dark:to-transparent  /* Dark theme */
  "
      />

      {/* Fade Right */}
      <div
        className="
    absolute right-0 top-0 h-full w-40 pointer-events-none z-40
    bg-gradient-to-l 
    from-white/100 to-transparent         /* Light theme */
    dark:from-black/80 dark:to-transparent  /* Dark theme */
  "
      />

      {/* SCROLL ROW */}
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
          text-3xl        /* mobile */
          sm:text-4xl     /* desktop */
          text-black
          dark:text-white 
          group-hover:scale-125 
          transition-transform duration-300 
          drop-shadow-[0_0_12px_rgba(255,255,255,0.3)]
        "
      />
      <p
        className="
          text-base       /* mobile */
          sm:text-xl      /* desktop */
          font-medium 
          text-black
          dark:text-white
          group-hover:text-white 
          transition
        "
      >
        {item.name}
      </p>
    </div>
  );
};

export default InfiniteTechScroll;
