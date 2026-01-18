"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaLinkedin, FaGithub, FaFigma } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import "../globals.css";

export default function Header() {
  const pathname = usePathname();

  const [showMenu, setShowMenu] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isFloatingOpen, setIsFloatingOpen] = useState(false);

  // 👉 MOBILE MENU REF (NEW)
  const mobileMenuRef = useRef(null);

  /* ───── SCROLL LOGIC (AUTO CLOSE MOBILE MENU) ───── */
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      if (current > lastScrollY + 20) setShowMenu(false);
      else if (current < lastScrollY - 20) setShowMenu(true);

      // 🔴 ADD: close mobile menu on scroll
      setMobileOpen(false);

      setLastScrollY(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  /* ───── OUTSIDE CLICK CLOSE (NEW) ───── */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target)
      ) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "AboutMe", path: "/AboutMe" },
    { name: "Projects", path: "/Projects" },
    { name: "Blogs", path: "/blog" },
    { name: "Figma", path: "/Figma" },
    { name: "For You", path: "/ForYou" },
    { name: "Contact", path: "/ContactMe" },
  ];

  const socialLinks = [
    { href: "https://www.linkedin.com/in/withshivam", icon: <FaLinkedin /> },
    { href: "https://github.com/withshivam-001", icon: <FaGithub /> },
    { href: "https://www.figma.com/@withshivam", icon: <FaFigma /> },
  ];

  return (
    <>
      {/* ───── HEADER BAR ───── */}
      <header className="fixed top-4 left-4 right-4 z-50 flex items-start justify-between">
        
        {/* LOGO (ALWAYS VISIBLE) */}
        <div className="relative bg-white dark:bg-[#0f0f0f] px-4 py-2 rounded-full shadow-md w-fit">
          <div className="flex items-center gap-3">
            <iframe
              src="https://lottie.host/embed/0ab0d16e-2c61-4b28-b90b-5b1923c44d64/klOv8BWWw3.lottie"
              className="w-7 h-7"
            />
            <span className="text-sm font-medium">withshivam_._</span>
            <span className="hidden sm:block bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-md text-xs">
              Web Designer
            </span>
          </div>

          {/* DESKTOP MENU */}
          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="absolute left-0 top-full mt-4 hidden md:flex flex-col gap-2"
              >
                {menuItems.map((item) => {
                  const active = pathname === item.path;
                  return (
                    <Link
                      key={item.name}
                      href={item.path}
                      className={`px-4 py-2 rounded-xl shadow-md text-sm transition
                        ${
                          active
                            ? "bg-black text-white dark:bg-white dark:text-black"
                            : "bg-white dark:bg-[#0f0f0f] text-gray-700 dark:text-gray-300 hover:scale-105"
                        }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* MOBILE TOGGLE */}
        <div className="md:hidden relative">
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="bg-white dark:bg-[#0f0f0f] px-4 py-2 rounded-full shadow-md text-sm"
          >
            ☰
          </button>

          {/* MOBILE MENU */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                ref={mobileMenuRef}   // 👈 IMPORTANT
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="absolute right-0 top-full mt-3 flex flex-col gap-2"
              >
                {menuItems.map((item) => {
                  const active = pathname === item.path;
                  return (
                    <Link
                      key={item.name}
                      href={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`px-4 py-2 rounded-xl shadow-md text-sm w-fit
                        ${
                          active
                            ? "bg-black text-white dark:bg-white dark:text-black"
                            : "bg-white dark:bg-[#0f0f0f] text-gray-700 dark:text-gray-300"
                        }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* ───── FLOATING SOCIAL BUTTON ───── */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center">
        {/* <AnimatePresence>
          {isFloatingOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col space-y-3 mb-3"
            >
              {socialLinks.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  className="w-12 h-12 bg-white dark:bg-gray-900 rounded-full flex items-center justify-center shadow-lg"
                >
                  {s.icon}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence> */}

        {/* <div onClick={() => setIsFloatingOpen((v) => !v)}>
          <iframe
            src="https://lottie.host/embed/4270e00d-fb75-4909-8665-bc9151407801/y02JQghZPW.lottie"
            className="w-20 h-[110px] pointer-events-none"
          />
        </div> */}
      </div>
    </>
  );
}
