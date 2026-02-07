"use client";

import React, { useEffect, useState } from "react";
import CardNavLite from "../Component/Cardnsv";

const Page = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      setTheme(mq.matches ? "dark" : "light");
    };

    applyTheme(); // set initial theme

    mq.addEventListener("change", applyTheme);

    return () => mq.removeEventListener("change", applyTheme);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <iframe
        src="https://lottie.host/embed/fc26f0df-9459-4498-b6c1-701be11c897b/Ty7EbiJsqA.lottie"
        className={theme === "dark" ? "dark" : ""}
        style={{
          width: "500px",
          height: "500px",
          border: "none",
        }}
      ></iframe>
      <CardNavLite
  title="Explore"
  items={[
    {
      label: "Products",
      links: [
        { label: "Watches", href: "#" },
        { label: "Accessories", href: "#" },
      ],
    },
    {
      label: "Company",
      links: [
        { label: "About Us", href: "#" },
        { label: "Careers", href: "#" },
      ],
    },
  ]}
/>

    </div>
  );
};

export default Page;
