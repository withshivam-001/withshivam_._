"use client";

import { motion } from "framer-motion";
import { 
  FaProjectDiagram,     // For +300
  FaUsers,              // For 100K
  FaClock,              // For +10
  FaGlobe               // For +280
} from "react-icons/fa";

export default function InnovationSection() {
  return (
    <section
      className="
      px-6 md:px-16 lg:px-28
      bg-white text-black 
      dark:bg-[#0d0d0d] dark:text-gray-200
      "
    >
      {/* HEADER */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-10 dark:text-white"
      >
        We Strive to Innovate
      </motion.h1>

      {/* SUB TEXT */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        viewport={{ once: true }}
        className="text-gray-700 dark:text-gray-300 text-lg md:text-xl max-w-5xl leading-relaxed mb-10 text-center"
      >
        <span className="font-semibold dark:text-white">Solid Strategy</span>{" "}
        aligned with business needs and robust data analysis are fundamental
        ingredients to extract actionable insights.
      </motion.p>

      {/* SUBTITLE */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-gray-600 dark:text-gray-400 font-semibold mb-6"
      >
        Some Number About Us
      </motion.p>

      {/* STAT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* CARD 1 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="p-6 rounded-2xl bg-gray-100 dark:bg-[#1a1a1a] shadow-sm dark:shadow-none"
        >
          <h3 className="text-4xl font-bold dark:text-white">+300</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            We have successfully completed 300+ projects
          </p>

          <FaProjectDiagram className="text-5xl mt-5 text-blue-600 dark:text-blue-400" />
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="p-6 rounded-2xl bg-gray-100 dark:bg-[#1a1a1a] shadow-sm dark:shadow-none"
        >
          <h3 className="text-4xl font-bold dark:text-white">100K</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Over 100k reviews from clients worldwide
          </p>

          <FaUsers className="text-5xl mt-5 text-purple-600 dark:text-purple-400" />
        </motion.div>

        {/* CARD 3 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="p-6 rounded-2xl bg-gray-100 dark:bg-[#1a1a1a] shadow-sm dark:shadow-none"
        >
          <h3 className="text-4xl font-bold dark:text-white">+10</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Years of experience
          </p>

          <FaClock className="text-5xl mt-5 text-yellow-600 dark:text-yellow-400" />
        </motion.div>

        {/* CARD 4 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="p-6 rounded-2xl bg-gray-100 dark:bg-[#1a1a1a] shadow-sm dark:shadow-none"
        >
          <h3 className="text-4xl font-bold dark:text-white">+280</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Team members all over the world
          </p>

          <FaGlobe className="text-5xl mt-5 text-green-600 dark:text-green-400" />
        </motion.div>

      </div>
    </section>
  );
}
