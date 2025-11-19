"use client";

import Image from "next/image";
import { useState } from "react";
import {
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiX,
} from "react-icons/fi";

const projects = [
  {
    id: 1,
    title: "AI Dashboard",
    desc: "A modern dashboard using machine learning UI.",
    features: ["AI Widgets", "Fast Processing", "Live Stats"],
    advantages: ["Lightweight", "Smooth UI", "Optimized"],
    work: "Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5  ",
    bestFor: "SaaS, Admin Panels",
    image: "/images/BG.jpg",
    github: "#",
  },
  {
    id: 2,
    title: "AI Dashboard",
    desc: "A modern dashboard using machine learning UI.",
    features: ["AI Widgets", "Fast Processing", "Live Stats"],
    advantages: ["Lightweight", "Smooth UI", "Optimized"],
    work: "Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5 Built in Next.js + Tailwind lorem*5  ",
    bestFor: "SaaS, Admin Panels",
    image: "/images/BG.jpg",
    github: "#",
  },
];

export default function ProjectsSection() {
  const [openCard, setOpenCard] = useState(null);
  const [openModal, setOpenModal] = useState(null);

  return (
    <section className="py-12 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">
        Projects on Clipboard
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => {
          const isOpen = openCard === p.id;

          return (
            <div
              key={p.id}
              className="bg-white dark:bg-slate-800 shadow-md rounded-xl p-4 transition-all duration-300"
            >
              {/* DESKTOP IMAGE */}
              <div className="relative w-full h-40 rounded-lg overflow-hidden mb-4 hidden sm:block">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-xl font-semibold">
                {p.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                {p.desc}
              </p>

              {/* BUTTONS */}
              <div className="flex justify-between items-center mt-4">

                {/* MOBILE PREVIEW */}
                <button
                  className="sm:hidden flex items-center gap-2 px-4 py-1 border rounded-lg text-sm"
                  onClick={() =>
                    setOpenCard(isOpen ? null : p.id)
                  }
                >
                  {isOpen ? <FiEyeOff /> : <FiEye />}
                  {isOpen ? "Hide" : "Preview"}
                </button>

                {/* DESKTOP PREVIEW */}
                <button
                  className="hidden sm:flex items-center gap-2 px-4 py-1 border rounded-lg text-sm"
                  onClick={() => setOpenModal(p)}
                >
                  <FiEye />
                  Preview
                </button>

                {/* GITHUB BUTTON */}
                <a
                  href={p.github}
                  target="_blank"
                  className="
                    group flex items-center 
                    border rounded-lg 
                    px-3 py-1 
                    overflow-hidden 
                    transition-all duration-300 
                    w-10 hover:w-25
                  "
                >
                  {/* TEXT */}
                  <span
                    className="
                      text-sm 
                      opacity-0 
                      -translate-x-4 
                      group-hover:opacity-100 
                      group-hover:translate-x-0 
                      transition-all duration-300 
                      whitespace-nowrap
                    "
                  >
                    GitHub
                  </span>

                  {/* ARROW */}
                  <FiArrowRight
                    className="
                      text-lg ml-auto 
                      transition-transform duration-300 
                      group-hover:-rotate-45
                    "
                  />
                </a>
              </div>

              {/* MOBILE EXPANDED SECTION */}
              <div
                className={`mt-4 sm:hidden overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? "max-h-[1200px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="relative w-full h-48 rounded-lg overflow-hidden mb-3">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <MobileDetails project={p} />
              </div>
            </div>
          );
        })}
      </div>

      {/* DESKTOP MODAL */}
      {openModal && (
        <Modal onClose={() => setOpenModal(null)}>
          <TwoColumnDetails project={openModal} />
        </Modal>
      )}
    </section>
  );
}

/* ---------- MOBILE DETAILS ---------- */
function MobileDetails({ project }) {
  return (
    <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
      <DetailBlock title="Description" text={project.desc} />
      <DetailList title="Features" list={project.features} />
      <DetailList title="Advantages" list={project.advantages} />
      <DetailBlock title="Work" text={project.work} />
      <DetailBlock title="Best For" text={project.bestFor} />

      <a
        href={project.github}
        className="text-blue-600 underline block pt-3"
      >
        Visit GitHub →
      </a>
    </div>
  );
}

/* ---------- DESKTOP 50/50 LAYOUT ---------- */
function TwoColumnDetails({ project }) {
  return (
    <div className="grid grid-cols-2 gap-6 h-[500px]">
      {/* LEFT IMAGE FIXED */}
      <div className="relative w-full h-full rounded-xl overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
        />
      </div>

      {/* RIGHT CONTENT SCROLLABLE */}
      <div className="overflow-y-auto pr-2 scrollbar-hide">
        <h3 className="text-2xl font-bold mb-2">
          {project.title}
        </h3>

        <MobileDetails project={project} />
      </div>
    </div>
  );
}

/* ---------- DETAIL BLOCK ---------- */
function DetailBlock({ title, text }) {
  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <p>{text}</p>
    </div>
  );
}

/* ---------- LIST BLOCK ---------- */
function DetailList({ title, list }) {
  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <ul className="list-disc ml-5">
        {list.map((i, idx) => (
          <li key={idx}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- MODAL ---------- */
function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4 z-50">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 w-full max-w-4xl relative animate-fadeIn">

        {/* CLOSE BUTTON */}
        <button
          className="absolute top-3 right-3 p-2 bg-slate-200 dark:bg-slate-700 rounded-full"
          onClick={onClose}
        >
          <FiX size={18} />
        </button>

        {children}
      </div>
    </div>
  );
}
