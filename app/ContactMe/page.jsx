"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Lottie from "lottie-react";
import { useEffect, useRef, useState } from "react";

export const metadata = {
  title: "Contact Me | Shivam - Let's Work Together",
  description:
    "Get in touch with Shivam for website development, UI/UX design, or frontend collaboration. Available for freelance and project work.",
  keywords: [
    "contact web developer",
    "hire frontend developer",
    "hire ui ux designer",
    "contact shivam",
    "nextjs developer contact"
  ],
};


export default function ContactPage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  const [animationData, setAnimationData] = useState(null);
  useEffect(() => {
    fetch("/animated-map.json")
      .then((res) => res.json())
      .then((data) => setAnimationData(data))
      .catch(() => console.warn("No Lottie file found."));
  }, []);

  return (
    <main className="bg-[#111] text-slate-100 font-[Inter]">
      {/* Header URL */}
      <div className="max-w-6xl mx-auto px-6 py-4 text-xs text-slate-400 border-b border-neutral-800">
        https://www.yoursite.com/contact
      </div>

      {/* Large Hero Section */}
      <section
        ref={ref}
        className="relative h-[60vh] flex items-center justify-center bg-[#1a1a1a] overflow-hidden"
      >
        <motion.h1
          style={{ x }}
          className="absolute text-[20rem] md:text-[25rem] font-extrabold text-[#222] leading-none select-none"
        >
          Contact
        </motion.h1>

        <div className="relative z-10 max-w-md text-left px-4">
          <p className="text-slate-300 text-sm leading-relaxed">
            Hi there! Happy to see you’re looking to get in touch with us.
            Whether you’re a potential client or just curious about our work,
            we’re excited to hear from you and learn more about how we can
            collaborate and create something unique.
          </p>
        </div>
      </section>

      {/* Contact Form + Map */}
      <section className="grid grid-cols-1 md:grid-cols-2 bg-[#f8f7f6] text-[#111] min-h-[80vh]">
        {/* LEFT SIDE */}
        <div className="flex flex-col justify-center px-10 py-16 space-y-10">
          <div>
            <h3 className="text-xs tracking-[2px] uppercase text-neutral-500 mb-3">
              Get in touch
            </h3>
            <p className="text-sm">
              hello@yoursite.com
              <br />
              Kempische Steenweg 293A, Bus 00 07, Hasselt (Belgium)
            </p>
          </div>

          <form className="space-y-6 text-sm">
            <div>
              <h3 className="text-xs tracking-[2px] uppercase text-neutral-500 mb-2">
                Leave a message
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  placeholder="Your name*"
                  className="border-b border-neutral-300 bg-transparent py-2 outline-none"
                />
                <input
                  placeholder="Your email*"
                  className="border-b border-neutral-300 bg-transparent py-2 outline-none"
                />
              </div>
              <textarea
                placeholder="Your message*"
                rows="4"
                className="w-full mt-4 border-b border-neutral-300 bg-transparent py-2 outline-none"
              />
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs text-neutral-500">
                <input type="checkbox" className="accent-red-500" /> I accept
                the <a className="underline">privacy policy*</a>
              </label>
              <label className="flex items-center gap-2 text-xs text-neutral-500">
                <input type="checkbox" className="accent-red-500" /> I would like
                to subscribe for the newsletter
              </label>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                type="button"
                className="flex items-center gap-2 px-5 py-2 bg-red-100 text-red-700 rounded-full text-xs hover:bg-red-200 transition"
              >
                Submit →
              </button>
              <div className="flex gap-4 text-xs text-neutral-700">
                <a className="hover:underline cursor-pointer">Instagram</a>
                <a className="hover:underline cursor-pointer">LinkedIn</a>
                <a className="hover:underline cursor-pointer">Facebook</a>
              </div>
            </div>
          </form>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center px-6 py-16">
          <div className="w-full max-w-md">
            {animationData ? (
              <Lottie animationData={animationData} loop />
            ) : (
              <div className="h-[400px] border border-neutral-300 rounded-md flex items-center justify-center text-sm text-neutral-500">
                Animated map placeholder
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111] text-slate-300 px-10 py-16 mt-[-1px] border-t border-neutral-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h4 className="text-lg font-medium mb-2">Let's collaborate!</h4>
            <a href="#" className="text-sm underline">
              hello@yoursite.com
            </a>
            <p className="text-xs text-slate-500 mt-2">
              Kempische Steenweg 293A, Bus 00 07, Hasselt (Belgium)
            </p>
          </div>

          <div className="text-xs space-y-2">
            <p className="text-slate-500 uppercase tracking-wider">Explore</p>
            <p>Home</p>
            <p>About</p>
            <p>Projects</p>
          </div>

          <div className="text-xs space-y-2">
            <p className="text-slate-500 uppercase tracking-wider">Follow us</p>
            <p>Instagram</p>
            <p>LinkedIn</p>
            <p>Facebook</p>
          </div>
        </div>

        <div className="mt-10 border-t border-neutral-800 pt-4 text-xs text-slate-500 text-center">
          © {new Date().getFullYear()} Your Company. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
