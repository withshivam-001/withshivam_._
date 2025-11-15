"use client";
import { useEffect, useState } from "react";

export default function Loading() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-transparent">
      <div className="w-8 h-8 relative transform rotate-45">
        <div
          className="absolute bg-orange-600 w-3.5 h-3.5 animate-ping"
          style={{ top: 0, left: 0, animationDuration: "1.2s" }}
        ></div>
        <div
          className="absolute bg-orange-600 w-3.5 h-3.5 animate-ping"
          style={{ top: 0, right: 0, animationDuration: "1.2s", animationDelay: "0.15s" }}
        ></div>
        <div
          className="absolute bg-orange-600 w-3.5 h-3.5 animate-ping"
          style={{ bottom: 0, right: 0, animationDuration: "1.2s", animationDelay: "0.3s" }}
        ></div>
        <div
          className="absolute bg-orange-600 w-3.5 h-3.5 animate-ping"
          style={{ bottom: 0, left: 0, animationDuration: "1.2s", animationDelay: "0.45s" }}
        ></div>
      </div>
      <p className="mt-6 text-gray-700 font-medium text-lg tracking-wide">
        Loading...
      </p>
    </div>
  );
}
