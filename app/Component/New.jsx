"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="w-full bg-[#f6f6f6] py-20 px-6 md:px-16 lg:px-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* LEFT — ABOUT ME TEXT WITH VERTICAL TITLE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -left-10 top-1/2 -translate-y-1/2 rotate-90 text-2xl font-semibold tracking-widest">
            ABOUT ME
          </div>

          <Image
            src="/mnt/data/7b36deb4-b319-4b48-b89a-453fa2ee9481.png"
            alt="About Photo 1"
            width={600}
            height={800}
            className="object-cover rounded-lg"
          />

          <p className="text-gray-600 mt-6 leading-relaxed text-sm md:text-[15px]">
            I'm Daniel Michael Alvarado and UI/UX Designer. Lorem ipsum dolor sit
            amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
            ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices
            gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
          </p>

          {/* INFO */}
          <div className="grid grid-cols-2 gap-3 mt-5 text-sm text-gray-700">
            <p><strong>Birthday:</strong> 01.07.1990</p>
            <p><strong>Age:</strong> 28</p>
            <p><strong>City:</strong> Dhaka, Bangladesh</p>
            <p><strong>Study:</strong> Chicago University</p>
            <p><strong>Degree:</strong> Master</p>
            <p><strong>Website:</strong> www.themfile.com</p>
            <p><strong>Mail:</strong> mymail@gmail.com</p>
            <p><strong>Phone:</strong> +77 022 177 05 05 T</p>
          </div>
        </motion.div>

        {/* MIDDLE IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center items-start"
        >
          <Image
            src="/mnt/data/7b36deb4-b319-4b48-b89a-453fa2ee9481.png"
            alt="About Photo 2"
            width={600}
            height={800}
            className="object-cover rounded-lg"
          />
        </motion.div>

        {/* RIGHT — EDUCATION */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-bold">EDUCATION</h2>

          <div>
            <h3 className="text-lg font-semibold">Dhaka Art University</h3>
            <p className="text-sm text-gray-600">Bangladesh</p>
            <p className="text-sm text-gray-600 mt-1">
              Bachelor’s Degree in Computer Science — Themefile Technical Institute, Dhaka, Bangladesh.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Dhaka University</h3>
            <p className="text-sm text-gray-600">Bangladesh</p>
            <p className="text-sm text-gray-600 mt-1">
              Bachelor’s Degree in Computer Science — Dhaka University, Dhaka, Bangladesh.
            </p>
          </div>

          {/* ARROWS */}
          <div className="flex gap-3 mt-10">
            <button className="w-10 h-10 border border-black flex items-center justify-center hover:bg-black hover:text-white transition">
              ←
            </button>
            <button className="w-10 h-10 border border-black flex items-center justify-center hover:bg-black hover:text-white transition">
              →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
