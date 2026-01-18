"use client";
import { useEffect, useState } from "react";

export default function Loading() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-transparent">
    
      <p className="mt-6 text-gray-700 font-medium text-lg tracking-wide">
        Loading...
      </p>
    </div>
  );
}
