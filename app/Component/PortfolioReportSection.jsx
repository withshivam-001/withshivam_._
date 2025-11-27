"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const cards = [
  {
    id: 1,
    title: "Community",
    desc: "Learn, grow, and build a space where ideas matter.",
    img: "/images/H12.png",
  },
  {
    id: 2,
    title: "Developers",
    desc: "A group of innovative and passionate developers.",
    img: "/images/H12.png",
  },
  {
    id: 3,
    title: "Creators",
    desc: "A place where creativity meets technology.",
    img: "/images/H12.png",
  },
  {
    id: 4,
    title: "Creators",
    desc: "A place where creativity meets technology.",
    img: "/images/H12.png",
  },
];

export default function Community() {
  return (
    <section className="w-full py-24 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-4 relative z-10"
      >
        <h2 className="text-5xl md:text-7xl font-bold mb-10 text-black dark:text-white">
          Our{" "}
          <span className="text-indigo-600 dark:text-indigo-400">Community</span>
        </h2>

        <div className="relative flex flex-col md:flex-row gap-6 justify-start items-start">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 120, rotate: 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{
                delay: index * 0.2,
                duration: 0.9,
                type: "spring",
                stiffness: 120,
              }}
              viewport={{ once: true }}
              className={`relative group w-full md:w-72 h-64 rounded-2xl shadow-xl overflow-hidden 
                transform transition-all duration-300 hover:-translate-y-2
                ${index === 1 ? "md:-ml-10 md:mt-12" : ""}
                ${index === 2 ? "md:-ml-20 md:mt-24" : ""}
                ${index === 3 ? "md:-ml-28 md:mt-36" : ""}
              `}
            >
              <Image
                src={card.img}
                fill
                alt={card.title}
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <motion.div
                className="absolute bottom-4 px-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500"
              >
                <h3 className="text-xl font-bold text-white">{card.title}</h3>
                <p className="text-sm mt-2 text-gray-200">{card.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
