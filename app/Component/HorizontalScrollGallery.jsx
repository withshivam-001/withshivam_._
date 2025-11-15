"use client";

import React from "react";/**
 * HorizontalScrollGallery.jsx
 *
 * Usage:
 *   <HorizontalScrollGallery />
 *
 * Drop your images into /public/mockups/ and update the `images` array.
 * This component pins while scrolling and translates the inner track horizontally.
 */

export default function HorizontalScrollGallery({
  images = defaultImages,
  height = "80vh",            // height of the pinned viewport area
  gap = 40,                   // gap (px) between slides
  slideWidth = 320,           // width of each slide in px (adjust to match your mockups)
  snap = true,                // enable scroll-snap on smaller screens
}) {
  const containerRef = React.useRef(null);
  const trackRef = React.useRef(null);
  const rafRef = React.useRef(null);

  // read prefers-reduced-motion
  const [reducedMotion] = React.useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  React.useEffect(() => {
    if (reducedMotion) return; // skip animation loop if user prefers reduced motion

    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    // total width of track content
    const slideCount = images.length;
    const trackWidth = slideCount * slideWidth + (slideCount - 1) * gap;

    let containerTop = 0;
    let containerHeight = 0;
    let viewportHeight = window.innerHeight;

    function calc() {
      const rect = container.getBoundingClientRect();
      // document-relative top
      containerTop = rect.top + window.scrollY;
      containerHeight = Math.max(rect.height, window.innerHeight);
      viewportHeight = window.innerHeight;
    }

    calc();
    window.addEventListener("resize", calc, { passive: true });

    // The vertical scroll range that should translate from 0 -> (trackWidth - viewportWidth)
    // We want the horizontal translation to happen while the section is "pinned".
    function update() {
      const scrollY = window.scrollY;
      // start when top of container hits top of viewport
      const start = containerTop;
      // length of scroll we want to map to horizontal movement:
      // choose containerHeight (so the pin region equals container height)
      const scrollRange = containerHeight;

      // progress between 0 and 1
      let prog = (scrollY - start) / scrollRange;
      prog = Math.max(0, Math.min(1, prog));

      const viewportWidth = window.innerWidth;
      const maxTranslate = Math.max(0, trackWidth - viewportWidth + 40); // small padding
      const tx = -maxTranslate * prog;

      // apply transform
      track.style.transform = `translate3d(${tx}px, 0, 0)`;

      rafRef.current = requestAnimationFrame(update);
    }

    // start the loop
    rafRef.current = requestAnimationFrame(update);

    return () => {
      window.removeEventListener("resize", calc);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images, gap, slideWidth, reducedMotion]);

  // simplified CSS-in-JS styles to keep component self-contained
  return (
    <section
      ref={containerRef}
      className="hsw-root"
      style={{
        position: "relative",
        height, // pinned area height
        overflow: "hidden",
        display: "block",
        background: "linear-gradient(180deg,#0b0710 0%, #0b0610 100%)",
        padding: "40px 0",
      }}
    >
      {/* centered container for content */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height,
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        {/* the track that will move horizontally */}
        <div
          ref={trackRef}
          className="hsw-track"
          style={{
            display: "flex",
            alignItems: "center",
            gap: `${gap}px`,
            paddingLeft: "60px",
            willChange: "transform",
            transition: reducedMotion ? "none" : "transform 0.1s linear",
          }}
        >
          {images.map((src, i) => (
            <div
              key={i}
              className="hsw-slide"
              style={{
                width: `${slideWidth}px`,
                flex: "0 0 auto",
                borderRadius: 18,
                boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
                overflow: "hidden",
                background: "#0d0b0f",
                border: "1px solid rgba(255,255,255,0.03)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={src}
                alt={`Mockup ${i + 1}`}
                style={{
                  display: "block",
                  width: "100%",
                  height: "auto",
                  objectFit: "cover",
                }}
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      {/* small helper styles (snap for smaller screens, reduced motion fallback) */}
      <style jsx>{`
        .hsw-root { box-sizing: border-box; }
        @media (max-width: 768px) {
          .hsw-track { gap: 24px !important; padding-left: 20px !important; }
          .hsw-slide { width: calc(70vw) !important; border-radius: 14px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hsw-track { transition: none !important; transform: none !important; }
        }

        /* optional visual polish: horizontal scroll snap on touch */
        @media (max-width: 1024px) {
          .hsw-track {
            scroll-snap-type: x mandatory;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 8px;
          }
          .hsw-slide { scroll-snap-align: center; }
        }
      `}</style>
    </section>
  );
}

/* ---------------------------
   Example defaults (replace)
   --------------------------- */
const defaultImages = [
  "../images/aditya.png",
  "/mockups/2.png",
  "/mockups/3.png",
  "/mockups/4.png",
  "/mockups/5.png",
];
