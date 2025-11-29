"use client";

import React, { useState, useEffect } from "react";
import Scroll from "./Scroll";
import GText from "./GredientText";
import Testimonial from "./Testimonial";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { GlowingEffect } from "@/components/ui/glowing-effect";
// import Scrollnew from "../Component/InfiniteTechScroll";
import BlurText from "./Blurtext";
import ScrollFloat from "../Component/ScrollFloat";
import HorizontalScrollGallery from "./HorizontalScrollGallery";
import InfiniteTechScroll from "./InfiniteTechScroll";
import { FlipWords } from "../../components/ui/flip-words";
import InfiniteScroller from "./HorizontalScrollGallery";
import { EncryptedText } from "../../components/ui/encrypted-text";
import Newsection from "./newherosection"
import FigmaProfile from "../Component/FigmaProfile"


// 🎨 Icons
const HtmlIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 512 512"
    fill="currentColor"
  >
    <path fill="#E34F26" d="M71 460L30 0h451l-41 460-185 52z" />
    <path fill="#F16529" d="M256 472l149-41 35-391H256z" />
    <path
      fill="#EBEBEB"
      d="M256 208h-75l-5-58h80V94H94l12 133h150v-56zm-83 149l-4-47h-60l8 90 119 33v-58l-63-18z"
    />
    <path
      fill="#FFF"
      d="M256 208v56h69l-7 74-62 18v58l119-33 13-148h-5l-6-65H256V94h158l-4 56h-79v58z"
    />
  </svg>
);

const ReactIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="-11.5 -10.23174 23 20.46348"
    fill="currentColor"
  >
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
    <g stroke="#61DAFB" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

const VueIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 221"
  >
    <path
      fill="#41B883"
      d="M204.8,0H256L128,220.8L0,0h97.92L128,51.2L157.44,0H204.8z"
    />
    <path fill="#35495E" d="M0,0l128,220.8L256,0h-51.2L128,132.48L51.2,0H0z" />
  </svg>
);

const SvelteIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 32 32"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M26.47,5.7A8.973,8.973,0,0,0,14.677,3.246L7.96,7.4a7.461,7.461,0,0,0-3.481,5.009,7.686,7.686,0,0,0,.8,5.058,7.358,7.358,0,0,0-1.151,2.8,7.789,7.789,0,0,0,1.4,6.028,8.977,8.977,0,0,0,11.794,2.458L24.04,24.6a7.468,7.468,0,0,0,3.481-5.009,7.673,7.673,0,0,0-.8-5.062,7.348,7.348,0,0,0,1.152-2.8A7.785,7.785,0,0,0,26.47,5.7"
      fill="#ff3e00"
    />
    <path
      d="M14.022,26.64A5.413,5.413,0,0,1,8.3,24.581a4.678,4.678,0,0,1-.848-3.625..."
      fill="#fff"
    />
  </svg>
);

const JQueryIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 512 512"
  >
    <path
      fill="#0769AD"
      d="M448 32H64C42.7 32 24 50.7 24 72v368c0 21.3 18.7 40 40 40h384c21.3 0 40-18.7 40-40V72c0-21.3-18.7-40-40-40z"
    />
    <path
      fill="#FFF"
      d="M384 256c0 70.7-57.3 128-128 128s-128-57.3-128-128..."
    />
  </svg>
);

const iconMap = {
  html: HtmlIcon,
  react: ReactIcon,
  vue: VueIcon,
  svelte: SvelteIcon,
  jquery: JQueryIcon,
};

// 🌈 Pill Component
const FrameworkPill = ({ framework, text, active, onClick }) => {
  const Icon = iconMap[framework];
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center px-4 py-2 rounded-full border transition-all duration-200 hover:scale-105 hover:shadow-md
      ${
        active
          ? "bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 shadow-sm"
          : "bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-900"
      }`}
    >
      <Icon className="w-4 h-4 mr-2" />
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {text}
      </span>
    </button>
  );
};

export default function Hero5() {
  const [activeTab, setActiveTab] = useState("react");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const screens = [
    "/images/screen1.png",
    "/images/Screen2.png",
    "/images/Screen3.png",
    "/images/Screen3.png",
    "/images/screen1.png",
    "/images/screen1.png",
    "/images/Screen3.png",
  ];

  const frameworks = [
    { id: "html", name: "HTML" },
    { id: "react", name: "React" },
    { id: "vue", name: "Vue" },
    { id: "svelte", name: "Svelte" },
    { id: "jquery", name: "jQuery" },
  ];

  return (
<div className="relative font-sans min-h-screen text-white">

  {/* Background Image */}
  <div
    className="
      absolute inset-0 
      bg-[url('/images/bg-light.jpg')] 
      dark:bg-[url('/images/dark.jpg')]
      bg-cover bg-center
    "
  />

  {/* Blur Layer */}
  <div className="absolute inset- dark:inset-0 backdrop-blur-xl bg-black/20" />

      {" "}
      <div className="mx-auto px-0 sm:px-0 py-0 sm:py-4">
        {/* Tagline */}
        <div
          className={`text-left mb-8 transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
        <Newsection />
          {/* <div className="inline-flex items-center px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 text-sm font-medium mb-6 ">
            UI/UX DESIGNER & WEB DEVELOPER
          </div>
          <h1 className="text-[1.8rem] text-center sm:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight text-montserrat">
          <EncryptedText
                  text="Hi, I’m Shivam"
                  revealDelayMs={100}
                /> <br />
            <span>
              Your next
              <FlipWords
                className="text-blue-700 dark:text-red-500 font-semibold font-montserrat"
                words={[" UI/UX", " Website", " Cinematographer", " Flutter"]}
              />
              designer. <br />
              Let’s create <br />
              something amazing.
            </span>
          </h1>
          <p className="text-sm text-gray-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
            I design intuitive, modern, and visually engaging experiences. Let’s
            turn your ideas into powerful digital products together.
          </p> */}
          {/* <Scrollnew /> */}
          {/* <Scroll /> */}
          
          {/* <HorizontalScrollGallery /> */}
          <InfiniteTechScroll />
          <FigmaProfile />
        </div>
        {/* Testimonials & Effects */}
        {/* <Testimonial /> */}
        {/* <div className="flex flex-col items-center justify-center px-4 text-center">
          <BlurText
            text="Hi, I'm Shivam — Let's."
            className="text-xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-2"
            animateBy="words"
            direction="top"
            delay={200}
          />
          <BlurText
            text="build something amazing."
            className="text-xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-tight"
            animateBy="words"
            direction="top"
            delay={250}
          />
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.08}
          >
            React Bits
          </ScrollFloat>
        </div> */}
        <GlowingEffect />
        {/* <InfiniteScroller
          items={screens}
          itemWidth="min-w-[160px] sm:min-w-[220px] md:min-w-[260px]"
        /> */}
      </div>
      <div className="mt-10">
        <TextHoverEffect text="withshivam" />
      </div>
    </div>
  );
}
