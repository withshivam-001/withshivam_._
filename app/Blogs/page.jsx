"use client";

import Image from "next/image";

const appImages = [
  "/images/app1.png",
  "/images/app2.png",
  "/images/app3.png",
  "/images/app4.png",
  "/images/app5.png",
  "/images/app6.png",
  "/images/app7.png",
];

export default function AppShowcaseScroll() {
  return (
    <div className="relative w-full overflow-hidden py-16 bg-[#0f0c1f]">
      {/* Fade Left */}
      <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-[#0f0c1f] to-transparent z-20"></div>

      {/* Fade Right */}
      <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-[#0f0c1f] to-transparent z-20"></div>

      <h2 className="text-center text-white text-4xl font-semibold mb-12">
        Made with FlutterFlow
      </h2>

      {/* Infinite Scroll Row */}
      <div className="flex gap-10 animate-scroll-x">
        {[...appImages, ...appImages].map((src, i) => (
          <div
            key={i}
            className="min-w-[260px] h-[540px] rounded-3xl overflow-hidden shadow-xl flex-shrink-0"
          >
            <Image
              src={src}
              alt="app"
              width={260}
              height={540}
              className="object-cover w-full h-full"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
