"use client";

import { useState, useEffect } from "react";
import { Loader } from "@/components/ui/loader"; // imported from shadcn-aceternity

export default function GlobalLoader({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate route/page loading
    const timer = setTimeout(() => setLoading(false), 2000); // adjust as needed
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
          <Loader />
        </div>
      ) : (
        children
      )}
    </>
  );
}
