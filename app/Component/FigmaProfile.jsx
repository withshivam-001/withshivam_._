"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { AiOutlineStar } from "react-icons/ai";
import { BsCreditCard, BsBagCheck } from "react-icons/bs";
import { RxCountdownTimer } from "react-icons/rx";
import { TbPlane } from "react-icons/tb";
import { AiOutlineCamera } from "react-icons/ai";

export default function ShowcasePage() {
  const generateSlug = (text) =>
    text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

  const items = [
    { title: "Landing Page", category: "Composable Commerce", image: "/images/H12.png", icon: <AiOutlineStar size={22} /> },
    { title: "Nike", category: "Composable Commerce", image: "/images/nike.jpg", icon: <BsCreditCard size={22} /> },
    { title: "OpenAI", category: "AI", image: "/images/openai.jpg", icon: <RxCountdownTimer size={22} /> },
    { title: "Claude", category: "AI", image: "/images/claude.jpg", icon: <TbPlane size={22} /> },
    { title: "NerdWallet", category: "Web Apps", image: "/images/nerdwallet.jpg", icon: <AiOutlineCamera size={22} /> },
    { title: "Netflix Jobs", category: "Web Apps", image: "/images/netflix.jpg", icon: <BsBagCheck size={22} /> },
  ];

  const categories = [
    "All",
    "Composable Commerce",
    "Web Apps",
    "AI",
    "Marketing & Media",
    "Platform Engineering",
  ];

  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(6);

  const filtered = active === "All" ? items : items.filter((i) => i.category === active);
  const visibleItems = filtered.slice(0, visible);

  return (
    <section className="w-full bg-white">
      {/* ❌ items-center removed */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 flex flex-col">

        {/* Heading (center only text, not section) */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-10 text-black max-w-3xl mx-auto">
          Meet thousands of beautiful websites built with Next.js by Vercel
        </h1>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActive(cat);
                setVisible(6);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition
                ${active === cat ? "bg-black text-white" : "text-black hover:bg-neutral-100"}
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Desktop Grid */}
        <div className="hidden sm:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
          {visibleItems.map((item, idx) => {
            const slug = generateSlug(item.title);

            return (
              <Link key={idx} href={`/showcase/${slug}`} className="group">
                <div className="bg-white border border-neutral-200 rounded-2xl p-3 transition-all duration-300 hover:-translate-y-3 hover:shadow-xl">
                  <div className="relative w-full h-44 sm:h-48 rounded-xl overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <h2 className="text-lg font-semibold text-black">{item.title}</h2>
                    <div className="w-10 h-10 flex items-center justify-center rounded-full border border-neutral-300 group-hover:bg-black group-hover:border-black">
                      <FiArrowRight className="text-black group-hover:text-white transition" />
                    </div>
                  </div>

                  <p className="text-sm text-neutral-500 mt-1">{item.category}</p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Mobile List */}
        <div className="flex sm:hidden flex-col gap-4 w-full max-w-md mx-auto">
          {visibleItems.map((item, idx) => {
            const slug = generateSlug(item.title);

            return (
              <Link key={idx} href={`/showcase/${slug}`}>
                <div className="flex items-center justify-between w-full bg-white border border-neutral-200 rounded-xl p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 flex items-center justify-center bg-neutral-100 rounded-xl">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold">{item.title}</h3>
                      <p className="text-sm text-neutral-500">{item.category}</p>
                    </div>
                  </div>
                  <FiArrowRight className="text-neutral-400" />
                </div>
              </Link>
            );
          })}
        </div>

        {visible < filtered.length && (
          <button
            onClick={() => setVisible(visible + 6)}
            className="mt-12 mx-auto px-6 py-2 border border-black rounded-xl text-sm font-medium hover:bg-black hover:text-white transition"
          >
            Load More
          </button>
        )}

      </div>
    </section>
  );
}
