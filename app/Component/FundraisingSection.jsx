"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function FundraisingSection() {
  return (
    <section className="relative w-full py-32 bg-[#FAFAFA] dark:bg-[#0B0B0B] overflow-hidden">
      {/* Background Image (changes on theme) */}
      {/* Light Mode BG */}
      {/* Light Mode BG */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        whileInView={{ opacity: 0.6, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute inset-0 -z-10 block dark:hidden"
      >
        <Image
          src="/images/BG.jpg"
          alt="bg-light"
          fill
          className="object-cover"
        />
      </motion.div>

      {/* Dark Mode BG */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        whileInView={{ opacity: 0.6, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute inset-0 -z-10 hidden dark:block"
      >
        <Image
          src="/144bef76-59fd-4858-ab03-2137a8a3f16d.png" // use same for now
          alt="bg-dark"
          fill
          className="object-cover opacity-40" // make dark version
        />
      </motion.div>

      {/* Floating Slack Card */}
      <div className="w-full flex justify-center mb-24">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Back floating cards */}
          <motion.div
            animate={{ rotate: [5, 7, 5] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 
              w-72 h-48 bg-blue-200 dark:bg-blue-900 rounded-2xl opacity-70"
          />

          <motion.div
            animate={{ rotate: [-5, -7, -5] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute -top-6 left-1/2 -translate-x-1/2 
              w-72 h-48 bg-indigo-200 dark:bg-indigo-900 rounded-2xl opacity-60"
          />

          {/* Main card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="relative bg-white dark:bg-[#111] w-80 shadow-xl p-6 rounded-2xl text-center z-10 border border-gray-200 dark:border-gray-800"
          >
            <h3 className="text-2xl font-semibold text-black dark:text-white mb-1">
              Slack Community
            </h3>

            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Join our Slack community for valuable tips and updates.
            </p>

            <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-full font-medium shadow hover:bg-blue-700 transition">
              Join community
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* MAIN SECTION */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20">
        {/* LEFT TEXT */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div
            className="inline-flex px-3 py-1 text-sm 
            bg-blue-50 dark:bg-blue-900 
            border border-blue-200 dark:border-blue-800 
            text-blue-600 dark:text-blue-300 
            rounded-full mb-4"
          >
            3-EASY STEPS
          </div>

          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight text-black dark:text-white">
            Fundraising.
            <br />
            Deployment.
            <br />
            <span className="text-blue-600 dark:text-blue-400">Reporting.</span>
          </h2>

          <p className="mt-6 text-gray-600 dark:text-gray-300 text-lg max-w-md">
            Fundraising, deployment, and reporting essentials for success.
          </p>
        </motion.div>

        {/* RIGHT ANIMATED LIST */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          className="flex flex-col gap-4"
        >
          {[
            "Build portfolio construction models",
            "Add actual deals & compare performance with plan",
            "Strategize future rounds and optimize reserves",
            "Model probabilistic exit scenarios",
            "Gather insights to improve fund performance",
            "Track and request KPIs",
            "Create LP-ready reports",
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex items-center gap-3 px-6 py-4 
                bg-white dark:bg-[#111] 
                border border-gray-200 dark:border-gray-800 
                rounded-full shadow-sm"
            >
              <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
              <p className="text-gray-700 dark:text-gray-300 text-sm">{item}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
