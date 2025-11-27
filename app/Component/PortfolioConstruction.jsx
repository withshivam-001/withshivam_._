"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function PortfolioSection() {
  const cards = [
    {
      title: "Precise Reserve Planning",
      desc: "Develop customized check size and reserve strategies based on types of investments.",
      img: "/images/H12.png",
    },
    {
      title: "Market Benchmarks",
      desc: "Develop a construction strategy based on real-world datasets of round sizes & valuations.",
      img: "/images/card2.png",
    },
    {
      title: "Flexible Waterfalls",
      desc: "Model European and American waterfalls with customizations in minutes.",
      img: "/images/card3.png",
    },
  ];

  return (
    <section className="w-full py-20 bg-gradient-to-br from-blue-100 to-blue-300 dark:from-gray-900 dark:to-gray-800">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center px-4"
      >
        <span className="text-xs px-3 py-1 rounded-full bg-blue-600 text-white dark:bg-blue-500">
          ⚙ Construction
        </span>
        <h2 className="text-4xl font-bold mt-4 dark:text-white">
          Portfolio Construction.
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mt-2 max-w-xl mx-auto">
          Plan reserve deployment and exit scenarios with a live forecast of your active portfolio.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-[420px] group"
          >
            {/* Full Background Image */}
            <Image
              src={card.img}
              alt={card.title}
              fill
              className="object-cover group-hover:scale-105 transition-all duration-500"
            />

            {/* Bottom fade overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

            {/* Text on top of image */}
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <h3 className="text-xl font-semibold drop-shadow-lg">{card.title}</h3>
              <p className="text-sm opacity-90 mt-1 drop-shadow-lg">{card.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
