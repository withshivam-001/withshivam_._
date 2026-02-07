"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FlipWords } from "../../components/ui/flip-words";


/* React Icons */
import { 
  RiLightbulbFlashLine,
  RiBankCard2Line,
  RiBillLine,
  RiRoadMapLine,
  RiMoneyDollarCircleLine,
  RiShoppingBag3Line 
} from "react-icons/ri";

import { ChevronRight } from "lucide-react";

export default function RampFeaturesSection({ className = "", items = defaultItems }) {
  return (
    <section className={`py-12 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-left mb-8">
          <h2 className="text-3xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
            My Project 
              
            <br/> on <FlipWords
                            className="text-blue-700 dark:text-blue-400 font-semibold font-montserrat"
                            words={["Authentication", "Expense Tracker", "Hindu Texts", "Task Management"]}
                          />
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-300">
            Replace multiple broken tools with Ramp, the platform designed to make finance faster and easier.
          </p>
        </div>

        {/* ============================== */}
        {/* 📱 MOBILE VIEW — ICON LIST */}
        {/* ============================== */}
        <div className="flex flex-col gap-6 sm:hidden">
          {items.map((item) => (
            <Link 
              href={`/features/${item.slug}`} 
              key={item.id}
              className="flex items-center justify-between active:scale-[0.98] transition"
            >
              <div className="flex items-center gap-4">
                
                {/* Icon Box */}
                <div className="w-16 h-16 bg-gray-100 dark:bg-slate-700 rounded-xl flex items-center justify-center text-gray-900 dark:text-gray-100 text-3xl">
                  {<item.icon />}
                </div>

                {/* Title + Subtitle */}
                <div>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </Link>
          ))}
        </div>

        {/* ============================== */}
        {/* 💻 DESKTOP VIEW — CARD GRID */}
        {/* ============================== */}
        <div className="hidden sm:grid gap-8 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl bg-[#f7f7f5] dark:bg-slate-800 p-6 shadow-sm border border-gray-200 dark:border-slate-700 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 leading-tight">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                  {item.subtitle}
                </p>

                {/* LEARN MORE LINK */}
                <Link
                  href={`/features/${item.slug}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:underline"
                >
                  Learn more →
                </Link>
              </div>

              <div className="w-full mt-6 rounded-[30px] bg-white border border-gray-200 dark:bg-slate-700 dark:border-slate-600">
                <div className="relative w-full h-60 md:h-52 lg:h-56 xl:h-60">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain rounded-2xl"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}


/* ====================================== */
/* DEFAULT ITEMS (add slugs here!) */
/* ====================================== */

const defaultItems = [
  {
    id: 1,
    title: "Ramp Intelligence",
    subtitle: "Put Ramp AI to work for you.",
    image: "/images/KK.jpg",
    icon: RiLightbulbFlashLine,
    slug: "ramp-intelligence",
  },
  {
    id: 2,
    title: "Corporate Cards",
    subtitle: "Control spend before it happens.",
    image: "/images/desktop/card.jpg",
    icon: RiBankCard2Line,
    slug: "corporate-cards",
  },
  {
    id: 3,
    title: "Expense Management",
    subtitle: "Expenses that submit themselves.",
    image: "/images/desktop/expense.jpg",
    icon: RiBillLine,
    slug: "expense-management",
  },
  {
    id: 4,
    title: "Travel",
    subtitle: "Travel that's always in policy.",
    image: "/images/desktop/travel.jpg",
    icon: RiRoadMapLine,
    slug: "travel",
  },
  {
    id: 5,
    title: "Accounts Payable",
    subtitle: "Process bills in seconds.",
    image: "/images/desktop/accounts.jpg",
    icon: RiMoneyDollarCircleLine,
    slug: "accounts-payable",
  },
  {
    id: 6,
    title: "Procurement",
    subtitle: "Run intake-to-pay without delay.",
    image: "/images/desktop/procurement.jpg",
    icon: RiShoppingBag3Line,
    slug: "procurement",
  },
];
