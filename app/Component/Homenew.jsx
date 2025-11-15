"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaLinkedin,
  FaDribbble,
  FaPinterest,
  FaBehance,
  FaXTwitter,
} from "react-icons/fa6";
import { SiFigma } from "react-icons/si";

export default function HomeHero() {
  return (
    <section className="min-h-screen flex flex-col lg:flex-row items-center justify-between px-6 md:px-16 py-10 bg-gray-50 dark:bg-[#0d0d0d] transition-colors duration-700">
      
      {/* Left Section */}
      <motion.div
        className="max-w-xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <span className="w-3 h-3 bg-sky-400 rounded-full"></span>
          <p className="text-sky-600 dark:text-sky-400 font-medium text-sm">
            AVAILABLE FOR WORK
          </p>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
          Hi, I’m a <br />
          <span className="text-gray-900 dark:text-gray-100">
            product designer©
          </span>
        </h1>

        <p className="text-gray-600 dark:text-gray-300 mt-6 text-base leading-relaxed">
          I have 11 years of experience working on useful and mindful products
          together with startups and known brands.
        </p>

        <button className="mt-8 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full shadow-md hover:opacity-80 transition">
          Contact Us
        </button>
      </motion.div>

      {/* Right Section */}
      <motion.div
        className="mt-10 lg:mt-0 flex flex-col items-center gap-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        <div className="flex gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-md p-4 w-56 md:w-64">
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">
              Cozydiadora
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Jakarta, Indonesia
            </p>
            <div className="mt-3 rounded-lg overflow-hidden">
              <Image
                src="/sample-design.png"
                alt="design"
                width={220}
                height={120}
                className="rounded-lg"
              />
            </div>
            <div className="mt-3 flex flex-col gap-1">
              <span className="text-xs font-medium bg-gray-100 dark:bg-gray-700 rounded-full px-3 py-1 w-fit">
                🧩 FRAMER EXPERT
              </span>
              <p className="text-sky-500 text-sm">$150 - $300 / HR</p>
            </div>
          </div>

          <Image
            src="/profile.jpg"
            alt="profile"
            width={180}
            height={180}
            className="rounded-3xl object-cover"
          />
        </div>

        <div className="bg-gradient-to-r from-indigo-400 to-purple-400 text-white rounded-3xl px-6 py-4 text-center text-sm w-full md:w-96">
          The most recent brands I happily worked with ❤️
          <div className="flex justify-center mt-2 gap-3 text-white font-semibold opacity-90">
            <span>SQUARESPACE</span>•<span>ASANA</span>•<span>ATTENT</span>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 mt-4 text-2xl text-gray-700 dark:text-gray-300">
          <SiFigma />
          <FaLinkedin />
          <FaDribbble />
          <FaPinterest />
          <FaBehance />
          <FaXTwitter />
        </div>
      </motion.div>
    </section>
  );
}
