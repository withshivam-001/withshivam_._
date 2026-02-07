// "use client";

// import React, { useState, useEffect } from "react";
// // import Scroll from "./Scroll";
// // import GText from "./GredientText";
// // import Testimonial from "./Testimonial";
// // import { TextHoverEffect } from "@/components/ui/text-hover-effect";
// // import { GlowingEffect } from "@/components/ui/glowing-effect";
// // import Scrollnew from "../Component/InfiniteTechScroll";
// // import BlurText from "./Blurtext";
// // import ScrollFloat from "../Component/ScrollFloat";
// // import HorizontalScrollGallery from "./HorizontalScrollGallery";
// import InfiniteTechScroll from "./Component/InfiniteTechScroll";
// // import { FlipWords } from "../../components/ui/flip-words";
// // import InfiniteScroller from "./HorizontalScrollGallery";
// // import { EncryptedText } from "../../components/ui/encrypted-text";
// // import Newsection from "./newherosection"
// import FigmaProfile from "./Component/FigmaProfile";
// import FloatingAboutCard from "./Component/FloatingAboutCard";
// import RGBAnimatedText from "./Component/RGBAnimatedText";
// // import CardStack from "../components/ui/sticky-scroll-reveal";

// // import Video from "../Component/video"

// // 🎨 Icons
// const HtmlIcon = ({ className }) => (
//   <svg
//     className={className}
//     xmlns="http://www.w3.org/2000/svg"
//     viewBox="0 0 512 512"
//     fill="currentColor"
//   >
//     <path fill="#E34F26" d="M71 460L30 0h451l-41 460-185 52z" />
//     <path fill="#F16529" d="M256 472l149-41 35-391H256z" />
//     <path
//       fill="#EBEBEB"
//       d="M256 208h-75l-5-58h80V94H94l12 133h150v-56zm-83 149l-4-47h-60l8 90 119 33v-58l-63-18z"
//     />
//     <path
//       fill="#FFF"
//       d="M256 208v56h69l-7 74-62 18v58l119-33 13-148h-5l-6-65H256V94h158l-4 56h-79v58z"
//     />
//   </svg>
// );

// const ReactIcon = ({ className }) => (
//   <svg
//     className={className}
//     xmlns="http://www.w3.org/2000/svg"
//     viewBox="-11.5 -10.23174 23 20.46348"
//     fill="currentColor"
//   >
//     <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
//     <g stroke="#61DAFB" strokeWidth="1" fill="none">
//       <ellipse rx="11" ry="4.2" />
//       <ellipse rx="11" ry="4.2" transform="rotate(60)" />
//       <ellipse rx="11" ry="4.2" transform="rotate(120)" />
//     </g>
//   </svg>
// );

// const VueIcon = ({ className }) => (
//   <svg
//     className={className}
//     xmlns="http://www.w3.org/2000/svg"
//     viewBox="0 0 256 221"
//   >
//     <path
//       fill="#41B883"
//       d="M204.8,0H256L128,220.8L0,0h97.92L128,51.2L157.44,0H204.8z"
//     />
//     <path fill="#35495E" d="M0,0l128,220.8L256,0h-51.2L128,132.48L51.2,0H0z" />
//   </svg>
// );

// const SvelteIcon = ({ className }) => (
//   <svg
//     className={className}
//     viewBox="0 0 32 32"
//     xmlns="http://www.w3.org/2000/svg"
//   >
//     <path
//       d="M26.47,5.7A8.973,8.973,0,0,0,14.677,3.246L7.96,7.4a7.461,7.461,0,0,0-3.481,5.009,7.686,7.686,0,0,0,.8,5.058"
//       fill="#ff3e00"
//     />
//     <path
//       d="M14.022,26.64A5.413,5.413,0,0,1,8.3,24.581a4.678,4.678,0,0,1-.848-3.625"
//       fill="#fff"
//     />
//   </svg>
// );

// const JQueryIcon = ({ className }) => (
//   <svg
//     className={className}
//     xmlns="http://www.w3.org/2000/svg"
//     viewBox="0 0 512 512"
//   >
//     <path
//       fill="#0769AD"
//       d="M448 32H64C42.7 32 24 50.7 24 72v368c0 21.3 18.7 40 40 40h384c21.3 0 40-18.7 40-40V72c0-21.3-18.7-40-40-40z"
//     />
//     <path fill="#FFF" d="M384 256c0 70.7-57.3 128-128 128s-128-57.3-128-128" />
//   </svg>
// );

// // 🌈 Pill Component
// const FrameworkPill = ({ framework, text, active, onClick }) => {
//   const Icon = iconMap[framework];
//   return (
//     <button
//       onClick={onClick}
//       className={`inline-flex items-center px-4 py-2 rounded-full border transition-all duration-200 hover:scale-105 hover:shadow-md
//       ${
//         active
//           ? "bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 shadow-sm"
//           : "bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-900"
//       }`}
//     >
//       <Icon className="w-4 h-4 mr-2" />
//       <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
//         {text}
//       </span>
//     </button>
//   );
// };

// export default function Hero5() {
//   const [activeTab, setActiveTab] = useState("react");
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setIsVisible(true), 100);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div className="relative w-full">
//       {/* ================= FIXED HERO ================= */}
//       <section className="fixed top-0 left-0 h-screen w-full overflow-hidden z-10">
//         {/* Background Image */}
//         <div
//           className="
//     absolute inset-0
//     bg-[url('/images/Phone1.png')]
//     sm:bg-[url('/images/BGBG1.png')]
//     dark:bg-[url('/images/Phone2.png')]
//     sm:dark:bg-[url('/images/BGBG.jpg')]

//     bg-cover bg-center
//   "
//         />

//         {/* Floating Card */}
//         <FloatingAboutCard />
//         <RGBAnimatedText />
//         {/* <CardStack /> */}

//       </section>

//       {/* ================= OVERLAP / SCROLL SECTION ================= */}
//     </div>
//   );
// }

"use client";

import Home from "./Component/Homepagemain";
import Threecard from "./Component/threecard";

export default function Page() {
  return (
    <>
      <Home />
      <Threecard />
    </>
  );
}
