"use client";

import React from "react";
import { motion } from "framer-motion";

import TextHighlighter from "../Component/TextHighlight";
import { GlowingEffectDemo } from "../Component/GlowingEffect";
import { AppleCardsCarouselDemo } from "../Component/AppleCard";
import HomeAbout from "../Component/HomeHeroAbout";
import InfiniteTechScroll from "../Component/InfiniteTechScroll";
import About from "../Component/aboutme";
import New from "../Component/New";

const AboutMe = () => {
  return (
    <>
      {/* WRAPPER THAT ALWAYS CENTERS CONTENT */}
      <div className="w-full flex flex-col items-center justify-center text-center px-4">

        {/* MAIN INTRO WRAPPER */}
        <div className="max-w-[380px] sm:max-w-[1300px] mx-auto">

          {/* ---------------- SMALL TITLE ---------------- */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-gray-500 text-4xl sm:text-7xl font-medium tracking-wide flex items-center gap-3 mt-9 justify-center "
          >
            Hi, I’m Shivam
          </motion.p>

          {/* ---------------- LARGE HEADING ---------------- */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="
              mt-6
              text-2xl sm:text-4xl md:text-5xl lg:text-5xl
              font-light text-gray-400 leading-tight
            "
          >
            As a tight-knit team of experts, we create memorable
            and emotional websites, digital experiences,
            and native apps.
          </motion.h1>

        </div>

        {/* ---------------- CAROUSEL SECTION ---------------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex items-center justify-center text-center min-h-[160px] w-full"
        >
          {/* <AppleCardsCarouselDemo /> */}
          {/* <New/> */}
        </motion.div>

        {/* ABOUT SECTION */}
        <About />

      </div>
    </>
  );
};

export default AboutMe;
