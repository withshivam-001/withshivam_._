"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function PortfolioUI() {
  const cards = [
    { img: "/p1.jpg", title: "SaaS – Website Design" },
    { img: "/p2.jpg", title: "Mobile AI App" },
    { img: "/p3.jpg", title: "Lattice – HR Management" },
    { img: "/p4.jpg", title: "AI Platform Onboarding" },
  ];

  return (
    <div className="w-full min-h-screen bg-[#f5f7fa] flex justify-center pt-20">
      <div className="grid grid-cols-2 gap-10 max-w-[1400px] px-4">

        {cards.map((item, i) => (
          <motion.div
            key={i}
            className="relative overflow-hidden rounded-3xl bg-white shadow-[0_8px_40px_rgba(0,0,0,0.06)] cursor-pointer border border-[#efefef]"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* image container */}
            <motion.div
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.07 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full h-[380px]"
            >
              <Image
                src={item.img}
                width={1400}
                height={900}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* bottom title */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute bottom-0 w-full bg-white/70 backdrop-blur-xl text-black font-semibold py-4 px-5 text-lg flex items-center justify-between"
            >
              <span>{item.title}</span>
              <span className="text-xl">↗</span>
            </motion.div>

          </motion.div>
        ))}

      </div>
    </div>
  );
}
