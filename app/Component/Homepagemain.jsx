import { motion } from "framer-motion";
import ShinyText from "../Component/Shinytext";


export default function Hero() {
  return (
    <section className="relative isolate w-full min-h-[100svh] overflow-hidden bg-white">
      {/* 🎥 BACKGROUND VIDEO (ONLY HERO) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/images/BGV.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* SIDE + BOTTOM FADE */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-white opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white opacity-95" />

      {/* 🔒 CENTER LOCK */}
      <div className="relative z-10 mt-15 min-h-[100svh] grid place-items-center">
        <div className="w-full max-w-[1400px] px-16">
          {/* TEXT WRAPPER */}
          <div className="relative">
            {/* 🔹 LEFT / TOP TEXT */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="max-w-[900px]"
            >
              <h1 className="leading-[0.95] font-semibold tracking-tight text-left">
                <span
                  className="block text-[clamp(4rem,9vw,9.5rem)]
                  bg-gradient-to-r from-[#C6DADD] to-[#AFCBD1]
                  bg-clip-text text-transparent"
                >
                  ENGINEER
                </span>

                <span
                  className="block text-[clamp(4rem,9vw,9.5rem)]
                  bg-gradient-to-r from-[#1F5F6E] to-[#2F8F9D]
                  bg-clip-text text-transparent"
                >
                  BY CODE,
                </span>
              </h1>
            </motion.div>

            {/* 🔹 RIGHT / BOTTOM TEXT */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
              className="mt-12 ml-auto max-w-[1000px] sm:max-w-[950px] text-right"
            >
              <h1 className="leading-[0.95] font-semibold tracking-tight">
                <span
                  className="block text-[clamp(4rem,9vw,9.5rem)]
                  bg-gradient-to-r from-[#1F6F7E] to-[#2FA0B3]
                  bg-clip-text text-transparent"
                >
                  DESIGNER BY
                </span>

                <span
                  className="block text-[clamp(4rem,9vw,9.5rem)]
                  bg-gradient-to-r from-[#D3E6EA] to-[#B9D7DE]
                  bg-clip-text text-transparent"
                >
                  HEART@
                </span>
              </h1>
            </motion.div>
          </div>

          {/* FOOTNOTE */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-20 flex justify-between text-sm text-[#2F6F7E]/70"
          >
            <p className="centre">
              3+ YEARS OF HUMAN-FIRST THINKING —{" "}
              <span className="font-medium centre-text">
                DELIVERED AT CAPGEMINI R&amp;D
              </span>
            </p>
            <p>(2022 – 2025)</p>
          </motion.div>
        </div>
        {/* <ShinyText
          className="text-5xl"
          text="✨ Shiny Text Effect"
          speed={2}
          delay={0}
          color="#b5b5b5"
          shineColor="#ffffff"
          spread={120}
          direction="left"
          yoyo={false}
          pauseOnHover={false}
          disabled={false}
        /> */}
      </div>
    </section>
  );
}
