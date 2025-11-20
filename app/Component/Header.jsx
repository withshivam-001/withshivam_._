"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaLinkedin, FaGithub, FaFigma } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import "../globals.css";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFloatingOpen, setIsFloatingOpen] = useState(false);

  // NEW STATES FOR SCROLL HEADER
  const [showSecondHeader, setShowSecondHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  /* ------------- SCROLL LOGIC ------------- */
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      if (current > lastScrollY + 20) {
        setShowSecondHeader(false); // hide on scroll down
      } else if (current < lastScrollY - 20) {
        setShowSecondHeader(true); // show on scroll up
      }

      setLastScrollY(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "AboutMe", path: "/AboutMe" },
    { name: "Social Profiles", path: "/SocialProfiles" },
    { name: "Projects", path: "/Projects" },
    { name: "Blogs", path: "/blog" },
    { name: "Figma Designs", path: "/Figma" },
    { name: "For You", path: "/ForYou" },
    { name: "Support", path: "/Support" },
    { name: "ContactMe", path: "/ContactMe" },
  ];

  const socialLinks = [
    { href: "https://www.linkedin.com/in/withshivam", icon: <FaLinkedin /> },
    { href: "https://github.com/withshivam-001", icon: <FaGithub /> },
    { href: "https://www.figma.com/@withshivam", icon: <FaFigma /> },
  ];

  /* Floating icon animations remain unchanged */
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const iconVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };

  return (
    <>
      {/* ───── MAIN HEADER ───────────────────────────── */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-[#0a0a0a] shadow-md">
        {/* FIRST HEADER */}
        <div className="border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center">
          {/* left content */}
          <div className="flex items-center space-x-2">
            <iframe
              src="https://lottie.host/embed/0ab0d16e-2c61-4b28-b90b-5b1923c44d64/klOv8BWWw3.lottie"
              className="w-8 h-8"
            />

            <span className="text-lg font-light">withshivam_._</span>

            <span className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-md text-xs">
              Web Designer & Developer
            </span>
          </div>

          {/* ---- SHOW TOGGLE INSIDE FIRST HEADER WHEN SECOND HIDDEN ---- */}
          {!showSecondHeader && (
            <motion.button
              onClick={() => setIsOpen(true)}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="ml-auto text-xl bg-black/10 dark:bg-white/10 px-3 py-1 rounded-lg"
            >
              ☰
            </motion.button>
          )}

          {/* mobile menu icon (always visible on mobile) */}
          {/* <button
            onClick={() => setIsOpen(false)}
            className="md:hidden ml-auto text-2xl"
          >
            😎
          </button> */}
        </div>

        {/* SECOND HEADER */}
        <AnimatePresence>
          {showSecondHeader && (
            <motion.div
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-b border-gray-200 dark:border-gray-800 overflow-x-auto bg-white dark:bg-[#0a0a0a]"
            >
              <nav className="flex space-x-4 px-2 py-3 text-[0.8rem] overflow-x-auto no-scrollbar whitespace-nowrap">
                {menuItems.map((item) => {
                  const active = pathname === item.path;
                  return (
                    <Link
                      key={item.name}
                      href={item.path}
                      className={`relative px-4 py-1 ${
                        active
                          ? "text-black dark:text-white"
                          : "text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {item.name}
                      {active && (
                        <span className="absolute left-0 bottom-0 w-full h-0.5 bg-black dark:bg-white"></span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ───── SIDEBAR ───────────────────────────── */}
      {/* ───── SIDEBAR (RIGHT SIDE) ───────────────────────────── */}
      {/* ───── SIDEBAR (RIGHT SIDE) ───────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-md backdrop-saturate-150 z-40"
            ></motion.div>

            {/* Smooth & Fast Right Slide Menu */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: 0.28,
                ease: [0.25, 0.8, 0.45, 1], // fast + smooth
              }}
              className="fixed top-0 right-0 h-full w-64 bg-black text-white p-6 z-50 rounded-l-2xl shadow-xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="text-2xl mb-6 hover:opacity-80 transition"
              >
                ✕
              </button>

              {/* Menu Items */}
              <div className="space-y-4">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 rounded-md text-sm transition ${
                      pathname === item.path
                        ? "bg-white/10"
                        : "hover:bg-white/10"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Social Icons */}
              <div className="flex space-x-4 mt-6 pt-4 border-t border-white/20">
                {socialLinks.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ───── FLOATING LOTTIE BUTTON + SOCIAL ICONS ───────────────────────────── */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center">
        <AnimatePresence>
          {isFloatingOpen && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="flex flex-col items-center space-y-3 mb-3"
            >
              {socialLinks.map((s, i) => (
                <motion.a
                  key={i}
                  variants={iconVariants}
                  href={s.href}
                  target="_blank"
                  className="w-12 h-12 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition"
                >
                  {s.icon}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div
          onClick={() => setIsFloatingOpen((v) => !v)}
          className="cursor-pointer"
        >
          <iframe
            src="https://lottie.host/embed/4270e00d-fb75-4909-8665-bc9151407801/y02JQghZPW.lottie"
            className="w-20 h-[110px] pointer-events-none border-none"
          />
        </div>
      </div>
    </>
  );
}
