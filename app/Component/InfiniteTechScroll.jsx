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
  SiPostgresql,
  SiFlutter,
  SiHtml5,
  SiCss3,
  SiMysql,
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
    /* ================= STRIP POSITION ================= */
    <div className="absolute left-0 right-0 bottom-[18%] z-20">
      
      {/* ================= GLASS STRIP ================= */}
      <div
        className="
          relative w-full overflow-hidden
          py-6
          bg-black/45 backdrop-blur-xl
        "
        style={{ "--gap": "90px" }}
      >
        {/* Heading */}
        <h2
          className="
            text-center uppercase font-semibold
            mb-6
            tracking-[0.6em]
            text-[11px] sm:text-[12px]
            text-white
          "
        >
          trusted by developers at
        </h2>

        {/* Fade Left */}
        <div className="absolute left-0 top-0 h-full w-40 bg-gradient-to-r from-black to-transparent z-10" />

        {/* Fade Right */}
        <div className="absolute right-0 top-0 h-full w-40 bg-gradient-to-l from-black to-transparent z-10" />

        {/* Scroll Row */}
        <div className="flex animate-scroll-left gap-[var(--gap)] relative z-20">
          {[...techItems, ...techItems].map((item, i) => (
            <TechIcon key={i} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

const TechIcon = ({ item }) => {
  const IconComponent = item.icon;

  return (
    <div className="flex items-center gap-3 shrink-0 group">
      <IconComponent
        className="
          text-2xl sm:text-3xl
          text-white
          group-hover:scale-125
          transition-transform duration-300
        "
      />
      <p className="text-sm sm:text-base font-medium text-white">
        {item.name}
      </p>
    </div>
  );
};

export default InfiniteTechScroll;
