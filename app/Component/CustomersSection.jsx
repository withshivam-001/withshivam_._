"use client";

import Image from "next/image";
import customers from "../data/customers.json";
import { motion } from "framer-motion";

export default function CustomersSection() {
  return (
    <section className="w-full py-24 bg-white dark:bg-[#0B0B0B]">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-black dark:text-white">
          Meet our customers
        </h2>

        <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          DEMO gives superpowers to marketing teams at thousands of world-class
          companies — from startups to enterprises.
        </p>

        {/* Cards grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customers.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`
    bg-white dark:bg-[#0A0A0A]
    border ${
      item.highlight
        ? "border-blue-300"
        : "border-[#DCE7FF] dark:border-[#1E2A40]"
    }
    rounded-2xl p-6 shadow-sm
    hover:shadow-md transition-all
  `}
              style={{ borderWidth: "1.5px" }}
            >
              {/* TOP ROW */}
              <div className="flex items-start justify-between">
                {/* LEFT: AVATAR + NAME */}
                <div className="flex items-center gap-3">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    width={52}
                    height={52}
                    className="rounded-full object-cover"
                  />

                  <div>
                    <h3 className="text-lg font-semibold text-black dark:text-white leading-tight">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {item.role}
                    </p>
                  </div>
                </div>

                {/* RIGHT: COMPANY URL */}
                {item.company && (
                  <a
                    href={`https://${item.company}`}
                    target="_blank"
                    className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:underline flex items-center gap-1"
                  >
                    {item.company}
                    <span className="inline-block text-black dark:text-white opacity-70">
                      ↗
                    </span>
                  </a>
                )}
              </div>

              {/* REVIEW TEXT */}
              <p className="mt-5 mb-4 text-[15px] text-gray-700 dark:text-gray-300 leading-relaxed">
                {item.text}
              </p>

              {/* TAG */}
              <span
                className="
    inline-block mt-2 px-3 py-1 text-xs rounded-full
    bg-[#F0F6FF] text-[#2D5FEF] border border-[#D3E3FF]
    dark:bg-[#122040] dark:text-[#7AA2FF] dark:border-[#1A2F55]
  "
              >
                {item.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
