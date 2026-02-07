"use client";
import { useRef } from "react";
import Carousel from "./infocard";
import SpotlightCard from "./cardinfo2";

export default function ThreeColumnSection() {
  return (
    <section className=" flex justify-center py-20 px-4 bg-black m-5 rounded-3xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1300px] w-full">

        {/* COLUMN 1 */}
        <Hover3D>
          <div className="bg-transparent rounded-2xl flex items-center justify-center h-[420px]">
            <Card title="Card 1" />
          </div>
        </Hover3D>

        {/* COLUMN 2 (split into two) */}
        <div className="flex flex-col gap-6">
          <Hover3D>
            <div className="bg-transparent rounded-2xl flex items-center justify-center h-[200px]">
              <Carousel
                baseWidth={400}
                autoplay={false}
                autoplayDelay={3000}
                pauseOnHover={false}
                loop={false}
                round={false}
              />
            </div>
          </Hover3D>

          <Hover3D>
            <div className="bg-transparent rounded-2xl flex items-center justify-center h-[220px]">
              <SpotlightCard
                className="custom-spotlight-card h-[200px] w-[370px] text-white"
                spotlightColor="rgba(0, 229, 255, 0.2)"
              >
                <p>Hey</p>
              </SpotlightCard>
            </div>
          </Hover3D>
        </div>

        {/* COLUMN 3 */}
        <Hover3D>
          <div className="bg-transparent rounded-2xl flex items-center justify-center h-[420px]">
            <Card title="Card 3" />
          </div>
        </Hover3D>

      </div>
    </section>
  );
}

/* FIXED SIZE CARD */
function Card({ title }) {
  return (
    <div className="w-[260px] h-[160px] bg-white rounded-xl shadow-md flex items-center justify-center">
      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
  );
}

/* =========================
   3D HOVER EFFECT (INLINE)
   ========================= */
function Hover3D({ children }) {
  const ref = useRef(null);

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    el.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.03)
    `;
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;

    el.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="transition-transform duration-300 ease-out will-change-transform"
    >
      {children}
    </div>
  );
}
