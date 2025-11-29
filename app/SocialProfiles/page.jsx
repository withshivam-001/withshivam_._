// import Image from "next/image";
// import { Plane, Receipt, Building2, ShoppingBag, FileSpreadsheet } from "lucide-react";

// export default function Page() {
//   const items = [
//     {
//       title: "Travel",
//       icon: <Plane className="w-5 h-5" />,
//       text: "Turn travel policies into guardrails everyone on the team will follow.",
//     },
//     {
//       title: "Expense management",
//       icon: <Receipt className="w-5 h-5" />,
//       text: "Automate expense management with Ramp's corporate card, reimbursements, and more.",
//     },
//     {
//       title: "Vendor management",
//       icon: <Building2 className="w-5 h-5" />,
//       text: "Track all your vendor data and discover pricing insights in one convenient place.",
//     },
//     {
//       title: "Procurement",
//       icon: <ShoppingBag className="w-5 h-5" />,
//       text: "Upgrade the entire procure-to-pay process, remove approval bottlenecks, and prevent out-of-policy spend.",
//     },
//     {
//       title: "Accounts payable",
//       icon: <FileSpreadsheet className="w-5 h-5" />,
//       text: "Automate your entire accounts payable workflow to record, approve, and pay every bill without manual entry.",
//     },
//   ];

//   return (
//     <main className="min-h-screen bg-white flex justify-center py-20 px-6">
//       <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 gap-8">

//         {/* Travel */}
//         <Card {...items[0]} />

//         {/* Middle black card image */}
//         <div className="rounded-3xl bg-[#F7F5F2] p-4 border border-neutral-200 shadow-sm flex items-center justify-center">
//           <Image
//             src="/card.png"
//             alt="Card"
//             width={550}
//             height={300}
//             className="rounded-2xl object-cover"
//           />
//         </div>

//         {/* Expense management */}
//         <Card {...items[1]} />

//         {/* Lower row */}
//         <Card {...items[2]} />
//         <Card {...items[3]} />
//         <Card {...items[4]} />
//       </div>
//     </main>
//   );
// }

// function Card({ title, icon, text }) {
//   return (
//     <div className="rounded-3xl bg-[#F7F5F2] border border-neutral-200 shadow-sm p-10">
//       <div className="flex justify-between items-start">
//         <h2 className="text-[22px] font-semibold">{title}</h2>
//         {icon}
//       </div>

//       <p className="text-neutral-600 mt-5 leading-relaxed">{text}</p>
//     </div>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function ShowcasePage() {
  // Auto-detect system theme
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setTheme(mq.matches ? "dark" : "light");
    mq.addEventListener("change", (e) => setTheme(e.matches ? "dark" : "light"));
  }, []);

  // JSON Data inside same file
  const items = [
    { title: "Sonos", category: "Composable Commerce", image: "/images/H12.png" },
    { title: "Nike", category: "Composable Commerce", image: "/images/nike.jpg" },
    { title: "OpenAI", category: "AI", image: "/images/openai.jpg" },
    { title: "Claude", category: "AI", image: "/images/claude.jpg" },
    { title: "NerdWallet", category: "Web Apps", image: "/images/nerdwallet.jpg" },
    { title: "Netflix Jobs", category: "Web Apps", image: "/images/netflix.jpg" }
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

  const filtered =
    active === "All"
      ? items
      : items.filter((i) => i.category === active);

  const visibleItems = filtered.slice(0, visible);

  return (
    <div className={`${theme === "dark" ? "dark" : ""}`}>
      <div className="min-h-screen py-14 px-4 sm:px-8 flex flex-col items-center bg-white dark:bg-black transition">

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-10 text-black dark:text-white">
          Meet thousands of beautiful <br /> websites built with Next.js by Vercel
        </h1>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActive(cat);
                setVisible(6);
              }}
              className={`
                px-4 sm:px-5 py-2 rounded-lg text-sm font-medium transition 
                ${
                  active === cat
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "text-black dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full max-w-7xl">
          {visibleItems.map((item, idx) => (
            <div
              key={idx}
              className="
                bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700
                rounded-2xl shadow-sm p-3 sm:p-3 transition-all duration-300 
                hover:-translate-y-4 hover:shadow-2xl group
              "
            >
              {/* Image */}
              <div className="relative w-full h-40 sm:h-48 rounded-xl overflow-hidden">
                <Image src={item.image} alt={item.title} fill className="object-cover" />
              </div>

              {/* Title + Arrow */}
              <div className="flex items-center justify-between mt-4">
                <h2 className="text-lg font-semibold text-black dark:text-white">
                  {item.title}
                </h2>

                {/* Perfect Arrow Button */}
                <div
  className="
    w-10 h-10 flex items-center justify-center rounded-full border 
    border-neutral-300 dark:border-neutral-600
    transition-all duration-300
    group-hover:bg-black dark:group-hover:bg-white
    group-hover:border-black dark:group-hover:border-white
    group-hover:scale-110
  "
>
  <svg
    className="
      w-4.5 h-4.5 text-black dark:text-white transition-all duration-300

      /* 🎯 PERFECT CENTER FIX */
      translate-x-[-1.5px] translate-y-[1.5px]

      /* Hover movement */
      group-hover:translate-x-[3px] group-hover:-translate-y-[3px]

      group-hover:text-white dark:group-hover:text-black
    "
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M7 17L17 7" />
    <path d="M10 7h7v7" />
  </svg>
</div>

              </div>

              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                {item.category}
              </p>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {visible < filtered.length && (
          <button
            onClick={() => setVisible(visible + 6)}
            className="
              mt-10 px-6 py-2 border rounded-xl text-sm font-medium 
              hover:bg-neutral-100 dark:hover:bg-neutral-800
              border-black dark:border-white text-black dark:text-white
              transition
            "
          >
            Load More
          </button>
        )}

      </div>
    </div>
  );
}
