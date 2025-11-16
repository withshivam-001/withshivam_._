"use client";
import { useRef } from "react";

export default function InfiniteScroller({
  items = [],
  className = "",
  itemWidth = "min-w-[300px]"
}) {
  const scrollRef = useRef(null);

  return (
    <div className={`overflow-hidden py-8 ${className}`}>
      <div
        ref={scrollRef}
        className="flex gap-6 whitespace-nowrap overflow-x-scroll no-scrollbar"
      >
        {[...items, ...items].map((img, i) => (
          <div
            key={i}
            className={`${itemWidth} rounded-2xl overflow-hidden shadow-lg`}
          >
            <img src={img} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
