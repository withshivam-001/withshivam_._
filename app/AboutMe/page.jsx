"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { EncryptedText } from "../../components/ui/encrypted-text";


/* ------------------------------------ */
/*  ANIMATION HELPERS                   */
/* ------------------------------------ */

// Alternate left/right entrance
const getEntranceVariants = (index) => ({
  hidden: { opacity: 0, x: index % 2 === 0 ? -70 : 70 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, type: "spring", delay: index * 0.15 },
  },
});

// Floating idle animation
const floatingAnimation = {
  animate: {
    y: [0, -6, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

/* ------------------------------------ */
/*  MAIN PORTFOLIO COMPONENT            */
/* ------------------------------------ */

export default function PortfolioGrid() {
  const items = [
    {
      title: "SaaS - Website Design",
      subtitle: "Put Ramp AI to work for you.",
      slug: "saas-website-design",
      video: "/images/new2.mp4", // 👈 remote URL video
    },
    {
      title: "AI Mobile App",
      subtitle: "Experience the next-gen AI.",
      slug: "mobile-ai-app",
      video: "/images/new2.mp4", // 👈 remote URL video
    },
    {
      title: "Lattice - HR Management",
      subtitle: "Expenses that submit themselves.",
      slug: "lattice-hr-management",
      image: "/images/H12.png",
    },
    {
      title: "AI Platform Onboarding",
      subtitle: "Onboarding meets automation.",
      slug: "ai-platform-onboarding",
      video: "images/new.mp4", // 👈 remote URL video
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black p-6 md:p-10 flex flex-col gap-8">

      {/* DESKTOP LAYOUT */}
      <div className="hidden md:flex w-full gap-6">
        <div className="w-[60%]"><DesktopCard item={items[0]} index={0} /></div>
        <div className="w-[40%]"><DesktopCard item={items[1]} index={1} /></div>
      </div>

      <div className="hidden md:flex w-full gap-6">
        <div className="w-[40%]"><DesktopCard item={items[2]} index={2} /></div>
        <div className="w-[60%]"><DesktopCard item={items[3]} index={3} /></div>
      </div>

      {/* MOBILE LAYOUT */}
      <div className="flex flex-col gap-6 md:hidden">
        {items.map((item, i) => (
          <MobileCard key={i} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------ */
/*  DESKTOP CARD                        */
/* ------------------------------------ */

function DesktopCard({ item, index }) {
  return (
    <motion.div
      variants={getEntranceVariants(index)}
      initial="hidden"
      whileInView="visible"
      animate="animate"
      viewport={{ once: true }}
      variants={floatingAnimation}
      whileHover={{ y: -6 }}
      className="
        group relative rounded-[44px]
        overflow-hidden border border-gray-200 dark:border-neutral-800
        bg-white dark:bg-neutral-900 shadow-xl
        hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)]
        transition-all duration-500
        h-[420px] md:h-[520px]
        pb-24
      "
    >

      {/* BACKGROUND MEDIA (IMAGE OR VIDEO) */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">

        {/* VIDEO (local OR URL) */}
        {item.video && (
          <motion.video
            src={item.video}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            whileHover={{ scale: 1.1, y: -8 }}
            transition={{ duration: 1.2, type: "spring" }}
          />
        )}

        {/* IMAGE */}
        {item.image && (
          <motion.div
            className="absolute inset-0"
            whileHover={{ scale: 1.1, y: -8 }}
            transition={{ duration: 1.2, type: "spring" }}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              priority
              className="object-cover"
            />
          </motion.div>
        )}

      </div>

      {/* BLUE FLARE GRADIENT */}
      <div
        className="
          absolute inset-0 z-10
          opacity-0 group-hover:opacity-60
          translate-y-10 group-hover:translate-y-0
          transition-all duration-700 pointer-events-none
          bg-gradient-to-t from-[#2f61ff] via-[#2f61ff88] to-transparent
        "
      />

      {/* FLOATING BOTTOM TITLE BAR */}
      <div
        className="
          absolute left-6 right-6 bottom-6 z-20
          bg-white dark:bg-neutral-800 rounded-3xl shadow-xl
          px-8 py-5 flex items-center justify-between
          transition-all duration-500
          group-hover:shadow-[0_8px_30px_rgba(47,97,255,0.45)]
        "
      >
        <h3 className="text-gray-900 dark:text-gray-100 text-lg font-semibold">
          {item.title}
        </h3>

        <Link href={`/project/${item.slug}`}>
          <motion.button
            whileHover={{ rotate: 360, scale: 1.15 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="
              w-12 h-12 rounded-full flex items-center justify-center
              bg-gray-200 dark:bg-neutral-700 text-black dark:text-white
            "
          >
            <FiArrowRight size={20} />
          </motion.button>
        </Link>
      </div>

    </motion.div>
  );
}

/* ------------------------------------ */
/*  MOBILE CARD                         */
/* ------------------------------------ */

function MobileCard({ item, index }) {
  return (
    <motion.div
      variants={getEntranceVariants(index)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      animate={{
        y: [0, -4, 0],
        transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
      }}
      className="
        flex items-center justify-between p-4 
        rounded-2xl bg-white dark:bg-neutral-900
        border border-gray-200 dark:border-neutral-800
      "
    >

      {/* IMAGE OR VIDEO THUMBNAIL */}
      <div className="w-12 h-12 rounded-xl overflow-hidden mr-4">
        {item.video ? (
          <video
            src={item.video}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <Image
            src={item.image}
            width={48}
            height={48}
            alt={item.title}
            className="object-cover"
          />
        )}
      </div>

      {/* TEXT */}
      <div className="flex flex-col flex-1">
        <h4 className="text-gray-900 dark:text-white font-semibold">
          {item.title}
        </h4>
        <p className="text-gray-500 text-sm">
          {item.subtitle}
        </p>
      </div>

      {/* ARROW LINK */}
      <Link href={`/project/${item.slug}`}>
        <motion.div
          whileHover={{ x: 8, rotate: 12 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.25 }}
        >
          <FiArrowRight className="text-gray-400 text-xl" />
        </motion.div>
      </Link>
    </motion.div>
  );
}
