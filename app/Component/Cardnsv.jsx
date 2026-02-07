"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { GoArrowUpRight } from "react-icons/go";

export default function CardNavLite({
  title = "Menu",
  items = [],
  bgColor = "#ffffff",
}) {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const cardsRef = useRef([]);
  const tlRef = useRef(null);

  const setCardRef = (i) => (el) => {
    if (el) cardsRef.current[i] = el;
  };

  const createTimeline = () => {
    const nav = navRef.current;
    if (!nav) return null;

    gsap.set(nav, { height: 56, overflow: "hidden" });
    gsap.set(cardsRef.current, { y: 40, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    tl.to(nav, {
      height: "auto",
      duration: 0.35,
      ease: "power3.out",
    });

    tl.to(
      cardsRef.current,
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.08,
        ease: "power3.out",
      },
      "-=0.2"
    );

    return tl;
  };

  useLayoutEffect(() => {
    tlRef.current = createTimeline();
    return () => tlRef.current?.kill();
  }, [items]);

  const toggle = () => {
    const tl = tlRef.current;
    if (!tl) return;

    if (!open) {
      setOpen(true);
      tl.play(0);
    } else {
      tl.reverse().eventCallback("onReverseComplete", () => setOpen(false));
    }
  };

  return (
    <div className="absolute left-1/2 -translate-x-1/2 top-6 w-[90%] max-w-[700px] z-50">
      <nav
        ref={navRef}
        className="rounded-xl shadow-md"
        style={{ backgroundColor: bgColor }}
      >
        {/* TOP BAR */}
        <div
          className="h-[56px] flex items-center justify-between px-4 cursor-pointer"
          onClick={toggle}
        >
          <h3 className="font-medium text-lg">{title}</h3>
          <span
            className={`transition-transform duration-300 ${
              open ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </div>

        {/* CONTENT */}
        <div className="px-3 pb-3 flex flex-col gap-2">
          {items.map((item, i) => (
            <div
              key={i}
              ref={setCardRef(i)}
              className="bg-gray-100 rounded-lg p-4 flex flex-col gap-2"
            >
              <span className="text-lg font-medium">{item.label}</span>
              {item.links?.map((l, idx) => (
                <a
                  key={idx}
                  href={l.href}
                  className="flex items-center gap-1 text-sm hover:opacity-70"
                >
                  <GoArrowUpRight />
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}
