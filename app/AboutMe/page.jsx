"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";

const slides = [
  {
    leftImage: "/images/Slide.png",
    rightImage: "/images/watch2.jpg",
    title: "Effortless Charm",
    heading: "Watches that Redefine Style",
    highlight: "Redefine",
    description:
      "Effortlessly elevate your look with our collection of classic watches that seamlessly transition from casual to formal.",
    features: [
      "Timeless Design",
      "Premium Quality Materials",
      "Versatile Style",
      "Reliable & Precise Movement",
    ],
    index: "01",
  },
  {
    leftImage: "/images/watch3.jpg",
    rightImage: "/images/watch4.jpg",
    title: "Urban Vibes",
    heading: "Designed for Modern Living",
    highlight: "Modern",
    description:
      "Bold watches crafted for city life with precision engineering and modern aesthetics.",
    features: [
      "Bold Urban Look",
      "Scratch Resistant Glass",
      "Comfort Fit Straps",
      "High Accuracy Movement",
    ],
    index: "02",
  },
];

export default function WatchSlider() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="w-full flex justify-center py-8 px-4">
      <div className="relative w-full max-w-[1300px] rounded-[28px] overflow-hidden bg-white dark:bg-black">

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >

            {/* ================= MOBILE VIEW ================= */}
            <div className="md:hidden relative h-[420px]">
              <Image
                src={slide.leftImage}
                alt={slide.title}
                fill
                className="object-cover"
                priority
              />

              <div className="absolute inset-0 bg-black/40" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h2 className="text-3xl font-bold">
                  {slide.title}
                </h2>
                <p className="mt-2 text-sm">
                  {slide.description}
                </p>
              </div>
            </div>

            {/* ================= DESKTOP VIEW ================= */}
            <div className="hidden md:grid grid-cols-12 h-[520px]">

              {/* LEFT IMAGE */}
              <div className="col-span-5 relative">
                <Image
                  src={slide.leftImage}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute bottom-8 left-8 text-white max-w-sm">
                  <h2 className="text-4xl font-bold">
                    {slide.title}
                  </h2>
                  <p className="mt-3 text-sm">
                    {slide.description}
                  </p>
                  <button className="mt-4 text-sm underline">
                    EXPLORE OUR TIMEPIECES
                  </button>
                </div>
              </div>

              {/* CENTER CONTENT */}
              <div className="col-span-4 bg-[#7fd1b9] dark:bg-[#1f7a68] p-8 flex flex-col justify-center">
                <h3 className="text-3xl font-semibold text-black dark:text-white">
                  {slide.heading.split(slide.highlight)[0]}
                  <span className="text-[#0a7a66] dark:text-[#6fffe6]">
                    {slide.highlight}
                  </span>
                  {slide.heading.split(slide.highlight)[1]}
                </h3>

                <ul className="mt-6 space-y-4 text-sm text-black dark:text-gray-100">
                  {slide.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-white dark:bg-black text-black dark:text-white flex items-center justify-center">
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* RIGHT IMAGE */}
              <div className="col-span-3 relative">
                <Image
                  src={slide.rightImage}
                  alt="watch"
                  fill
                  className="object-cover"
                />

                <div className="absolute bottom-8 right-8 text-white text-sm">
                  {slide.index} / {slides.length}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ARROW BUTTON (ALL DEVICES) */}
        <button
          onClick={nextSlide}
          className="
            absolute right-4 bottom-4 md:top-1/2 md:-translate-y-1/2
            z-20 w-12 h-12 rounded-full
            bg-white dark:bg-black
            text-black dark:text-white
            flex items-center justify-center
            shadow-lg hover:scale-110 transition
          "
        >
          <FiArrowRight size={22} />
        </button>
      </div>
    </div>
  );
}
