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
  const pathname = usePathname();

  // Enable Smooth Scroll Globally
  useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.style.scrollBehavior = "smooth";
    }
  }, []);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "AboutMe", path: "/AboutMe" },
    { name: "Social Profiles", path: "/SocialProfiles" },
    { name: "Projects", path: "/Projects" },
    { name: "Blogs", path: "/Blogs" },
    { name: "Figma Designs", path: "/FigmaDesgns" },
    { name: "For You", path: "/ForYou" },
    { name: "Support", path: "/Support" },
    { name: "ContactMe", path: "/ContactMe" },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/withshivam",
      icon: <FaLinkedin className="text-lg" />,
      bgHover: "hover:bg-blue-600 hover:text-white",
    },
    {
      name: "GitHub",
      href: "https://github.com/withshivam-001",
      icon: <FaGithub className="text-lg" />,
      bgHover: "hover:bg-black hover:text-white",
    },
    {
      name: "Figma",
      href: "https://www.figma.com/@withshivam",
      icon: <FaFigma className="text-lg" />,
      bgHover: "hover:bg-pink-500 hover:text-white",
    },
  ];

  const handleLinkClick = () => {
    setTimeout(() => setIsOpen(false), 150);
  };

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.18 },
    },
  };

  const iconVariants = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.42, ease: "easeOut" },
    },
    exit: { opacity: 0, y: 12, transition: { duration: 0.28 } },
  };

  // toggle handler that also supports keyboard
  const toggleFloating = () => setIsFloatingOpen((s) => !s);
  const onKeyToggle = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFloating();
    }
  };

  return (
    <>
      {/* ─── HEADER ───────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 w-full z-50 transition-colors duration-500 bg-white text-gray-800 dark:bg-[#0a0a0a] dark:text-gray-300 shadow-md">
        {/* Top Header */}
        <div className="border-b border-gray-200 dark:border-gray-800">
          <div className="w-full px-3 md:px-6 py-3 flex items-center space-x-4 relative">
            {/* Logo + Title */}
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6">
                <iframe
                  src="https://lottie.host/embed/0ab0d16e-2c61-4b28-b90b-5b1923c44d64/klOv8BWWw3.lottie"
                  className="w-8 h-8 border-none"
                  title="Animated Icon"
                ></iframe>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-sm font-semibold">withshivam_._</span>
                <span className="bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 text-xs px-2 py-0.5 rounded-md">
                  Web Designer & Developer
                </span>
              </div>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-gray-500 dark:text-gray-300 focus:outline-none ml-auto text-xl"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? "✕" : "⋮"}
            </button>

            {/* Mobile Dropdown */}
            {isOpen && (
              <div className="absolute right-2 top-14 w-52 bg-black/95 dark:bg-black border border-gray-700 rounded-3xl shadow-2xl p-3 space-y-2 backdrop-blur-xl transition-all duration-300 animate-fade-in">
                {menuItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.path}
                    onClick={handleLinkClick}
                    className={`block text-sm px-3 py-2 rounded-md text-center transition-all duration-200 ${
                      pathname === item.path
                        ? "bg-white/10 text-white font-medium"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}

                <div className="border-t border-gray-700 my-2"></div>

                <div className="flex justify-center space-x-4 mt-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-9 h-9 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 transition ${social.bgHover}`}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-800 overflow-x-auto bg-white dark:bg-[#0a0a0a]">
          <nav className="w-full flex items-center justify-start text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap overflow-x-auto no-scrollbar px-2">
            {menuItems.map((item, index) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={index}
                  href={item.path}
                  className={`relative py-3 px-4 hover:text-gray-900 dark:hover:text-white transition-colors shrink-0 ${
                    isActive ? "text-black dark:text-white" : ""
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute left-0 bottom-0 w-full h-0.5 bg-black dark:bg-white rounded-t-md"></span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* ─── FLOATING TOGGLE (LOTTIE ICON + ANIMATED SOCIAL ICONS) ───────────────── */}
      <div className="fixed bottom-6 right-6 flex flex-col items-center z-50">
        {/* Social Icons (fade in one by one) */}
        <AnimatePresence>
          {isFloatingOpen && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="flex flex-col items-center space-y-3 mb-3"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  variants={iconVariants}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 shadow-lg shadow-gray-400/50 dark:shadow-black/50 transform transition-all duration-500 ease-in-out hover:scale-110 ${social.bgHover}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Lottie Toggle Button (no bg, no border, smaller size) */}
        <div
          role="button"
          tabIndex={0}
          onClick={toggleFloating}
          onKeyDown={onKeyToggle}
          className="cursor-pointer flex flex-col items-center outline-none"
          aria-pressed={isFloatingOpen}
        >
          <iframe
            src="https://lottie.host/embed/4270e00d-fb75-4909-8665-bc9151407801/y02JQghZPW.lottie"
            className="w-[80px] h-[110px] border-none pointer-events-none"
            title="Toggle Animation"
            style={{
              background: "transparent",
            }}
            allowTransparency="true"
          ></iframe>
        </div>
      </div>
    </>
  );
}
