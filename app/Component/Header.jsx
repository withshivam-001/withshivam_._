"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaLinkedin, FaGithub, FaFigma } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import "../globals.css";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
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
    { href: "https://www.linkedin.com/in/withshivam", icon: <FaLinkedin /> },
    { href: "https://github.com/withshivam-001", icon: <FaGithub /> },
    { href: "https://www.figma.com/@withshivam", icon: <FaFigma /> },
  ];

  // Sidebar Animations
  const sidebarVariants = {
    hidden: { x: "-100%", opacity: 0 },
    show: { x: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { x: "-100%", opacity: 0, transition: { duration: 0.3 } },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  };

  return (
    <>
      {/* ─── MAIN TOP HEADER ───────────────────────── */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-[#0a0a0a] shadow-md text-gray-800 dark:text-gray-300">

        {/* FIRST HEADER ------------------ */}
        <div className="border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center">
          <div className="flex items-center space-x-2">
            <iframe
              src="https://lottie.host/embed/0ab0d16e-2c61-4b28-b90b-5b1923c44d64/klOv8BWWw3.lottie"
              className="w-8 h-8 border-none"
            ></iframe>

            <div className="flex items-center space-x-2">
              <span className="text-sm font-semibold">withshivam_._</span>
              <span className="bg-gray-100 dark:bg-gray-800 dark:text-gray-400 px-2 py-0.5 rounded-md text-xs">
                Web Designer & Developer
              </span>
            </div>
          </div>

          {/* HAMBURGER - OPEN SIDEBAR */}
          <button onClick={() => setIsOpen(true)} className="md:hidden ml-auto text-2xl">
            😎
          </button>
        </div>

        {/* SECOND HEADER (YOUR OLD NAV BAR) ------------------ */}
        <div className="border-b border-gray-200 dark:border-gray-800 overflow-x-auto bg-white dark:bg-[#0a0a0a]">
          <nav className="w-full flex items-center text-sm space-x-1 text-gray-500 dark:text-gray-400 whitespace-nowrap no-scrollbar px-2 overflow-x-auto">
            {menuItems.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`relative py-3 px-4 shrink-0 transition-colors 
                  ${active ? "text-black dark:text-white" : "hover:text-black dark:hover:text-white"}`}
                >
                  {item.name}
                  {active && (
                    <span className="absolute left-0 bottom-0 w-full h-0.5 bg-black dark:bg-white"></span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* ─── SIDEBAR + OVERLAY ───────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              variants={overlayVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Sidebar */}
            <motion.aside
              variants={sidebarVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="fixed top-0 left-0 h-full w-72 bg-black text-white shadow-2xl z-50 p-6 rounded-r-2xl"
            >
              {/* Close Button */}
              <button className="text-2xl mb-6" onClick={() => setIsOpen(false)}>
                ✕
              </button>

              {/* Sidebar Links */}
              <div className="space-y-4">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 rounded-lg text-sm 
                    ${pathname === item.path ? "bg-white/10 font-semibold" : "hover:bg-white/10"}`}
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
                    className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
