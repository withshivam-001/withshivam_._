"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes"; // <-- ADD THIS

// FlipWords ALWAYS visible (mobile + desktop)
const FlipWords = dynamic(
  () => import("../../components/ui/flip-words").then((m) => m.FlipWords),
  { ssr: false }
);

export default function HeroSection() {
  const { theme } = useTheme(); // <-- FIX THEME

  return (
    <section className="relative w-full overflow-hidden bg-white dark:bg-transparent">
      <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-10 md:px-14 py-10 md:py-10 relative">
        {/* RIGHT LOTTIE ANIMATION (NEW ONE) */}
        <div className="hidden lg:block absolute right-0 top-10 w-[720px] aspect-square">
          <iframe
            src="https://lottie.host/embed/64f00d25-b791-487b-8aa9-0885cf1c817c/4wQE315DXO.lottie"
            className={theme === "dark" ? "invert" : ""}
            style={{
              width: "1000px",
              height: "500px",
              border: "none",
            }}
          ></iframe>
        </div>

        {/* TEXT BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10 max-w-3xl"
        >
          {/* TOP TEXT */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl font-medium text-neutral-800 dark:text-neutral-200 mb-5"
          >
            Hello! I’m Shivam Vishwakarma
          </motion.p>

          {/* HERO TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="
              font-extrabold 
              text-[64px] leading-[1.03] tracking-tight
              sm:text-[62px]
              md:text-[84px] md:leading-[1.05]
              text-neutral-900 dark:text-neutral-100
            "
          >
            Designing digital <br />
            product with <br />
            emphasis <br />
            <span className="text-neutral-400 inline-block">
              <FlipWords
                className="text-neutral-400 dark:text-red-500 font-semibold"
                words={[
                  "Website design",
                  "UI/UX",
                  "Website",
                  "Cinematography",
                  "Flutter",
                ]}
              />
            </span>
          </motion.h1>

          {/* SUBTEXT */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="max-w-md text-neutral-500 dark:text-neutral-400 text-sm md:text-base mt-6"
          >
            A multidisciplinary designer focusing on visual design to achieve
            online growth.
          </motion.p>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-10 px-7 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black 
                      text-lg font-semibold shadow-md flex items-center gap-2 w-fit hover:text-white bg-black dark:hover:bg-black text-white"
          >
            Let’s Talk →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
