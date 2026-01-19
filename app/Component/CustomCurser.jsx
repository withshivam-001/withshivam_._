"use client";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-6 h-6 hidden sm:block rounded-full border-3 border-red-600 pointer-events-none z-[9999] mix-blend-difference"
      style={{
        transform: `translate(${pos.x - 12}px, ${pos.y - 12}px)`,
        transition: "transform 0.05s linear",
      }}
    ></div>
  );
}
