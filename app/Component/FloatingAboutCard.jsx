"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa6";

export default function FloatingConnect() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* FLOATING DOT + TEXT */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        
        {/* TEXT */}
        <span className="block text-sm font-medium text-gray-700 bg-white px-3 py-1 rounded-full shadow animate-fade">
          Connect with me
        </span>

        {/* DOT */}
        <button
          onClick={() => setOpen(!open)}
          className="relative w-7 h-7 rounded-full bg-white sm:bg-red-500"
        >
          <span className="absolute inset-0 rounded-full bg-white sm:bg-red-500 animate-ping" />
        </button>
      </div>

      {/* CARD */}
      {open && (
        <div className="fixed bottom-20 right-6 sm:right-20 z-30 animate-card">
          <div className="w-[90vw] max-w-[320px] bg-white rounded-3xl shadow-2xl overflow-hidden">

            {/* COVER */}
            <div className="relative h-32">
              <Image
                src="/images/BGBG1.png"
                alt="Cover"
                fill
                className="object-cover"
              />
            </div>

            {/* AVATAR */}
            <div className="-mt-10 flex justify-center">
              <div className="w-20 h-20 rounded-full border-4 border-white overflow-hidden bg-white">
                <Image
                  src="/images/avatar.png"
                  alt="Avatar"
                  width={80}
                  height={80}
                />
              </div>
            </div>

            {/* CONTENT */}
            <div className="px-5 pt-2 pb-5 text-center">
              <h3 className="text-base font-semibold text-gray-900">
                Shivam Vishwakarma
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                UI/UX Designer & Web Developer
              </p>

              {/* SOCIAL ICONS */}
              <div className="flex justify-center gap-4 mb-4">
                <Social href="https://instagram.com"><FaInstagram /></Social>
                <Social href="https://twitter.com"><FaXTwitter /></Social>
                <Social href="https://linkedin.com"><FaLinkedinIn /></Social>
                <Social href="https://github.com"><FaGithub /></Social>
              </div>

              {/* STATS */}
              <div className="grid grid-cols-3 text-xs border-t pt-3">
                <div>
                  <p className="font-semibold">72.9K</p>
                  <p className="text-gray-400">Likes</p>
                </div>
                <div>
                  <p className="font-semibold">828</p>
                  <p className="text-gray-400">Posts</p>
                </div>
                <div>
                  <p className="font-semibold">342.9K</p>
                  <p className="text-gray-400">Views</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* SOCIAL BUTTON */
const Social = ({ children, href }) => (
  <a
    href={href}
    target="_blank"
    className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-green-500 hover:text-white transition"
  >
    {children}
  </a>
);
