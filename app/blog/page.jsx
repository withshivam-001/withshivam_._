"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import blogs from "../data/blogs.json";
import BlogCard from "../Component/BlogCard";
import { FlipWords } from "@/components/ui/flip-words";
// import MorePosts from "../../Component/MorePosts";


/**
 * BlogPageResponsive — without repeating layout
 * Added: scroll-driven dark overlay that gradually turns page black on scroll.
 */

// Import Roboto font
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function BlogPageResponsive() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  // Base background (theme based). Keep this to preserve your existing dark/light behavior.
  const [bgStyle, setBgStyle] = useState("#ffffff");

  // NEW: scroll progress (0..1) used to render an overlay that darkens with scroll
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const darkGradient = `
      radial-gradient(circle at 20% 80%, rgba(10,23,87,0.40) 0%, rgba(10,23,87,0.00) 60%),
      radial-gradient(circle at 70% 20%, rgba(10,23,87,0.40) 0%, rgba(10,23,87,0.00) 70%),
      linear-gradient(135deg, #000000, #000000)
    `;

    // Apply theme-based base background (runs once + on system theme change)
    if (typeof window !== "undefined" && window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const apply = (mql) => {
        setBgStyle(mql.matches ? darkGradient : "#ffffff");
      };
      apply(mq);
      const handler = (e) => apply(e);
      if (mq.addEventListener) {
        mq.addEventListener("change", handler);
        return () => mq.removeEventListener("change", handler);
      } else if (mq.addListener) {
        mq.addListener(handler);
        return () => mq.removeListener(handler);
      }
    } else {
      setBgStyle("#ffffff");
    }
  }, []);

  // NEW: scroll listener to compute progress 0..1 and set scrollProgress

  const promo = useMemo(
    () => [
      { title: "UI/UX", img: "/images/bg1.jpg" },
      { title: "Product Management", img: "/images/bg2.jpg" },
      { title: "AI", img: "/images/bg3.jpg" },
    ],
    []
  );

  const categories = useMemo(() => {
    const s = new Set();
    blogs.forEach((b) => {
      if (b && b.category) s.add(String(b.category).trim());
    });
    promo.forEach((p) => s.add(p.title));
    return ["All", ...Array.from(s)];
  }, [promo]);

  const norm = (v) => (v ? String(v).trim().toLowerCase() : "");

  // filtered posts — tolerant matching
  const filtered = useMemo(() => {
    const q = norm(query);
    const selectedNorm = norm(selectedCategory);

    return blogs
      .filter((b) => {
        const bCat = norm(b.category);
        const matchesCategory =
          selectedCategory === "All" ||
          (bCat &&
            (bCat === selectedNorm ||
              bCat.includes(selectedNorm) ||
              selectedNorm.includes(bCat)));

        const hay = `${b.title || ""} ${
          b.shortDesc || b.excerpt || ""
        }`.toLowerCase();
        const matchesQuery = q === "" || hay.includes(q);

        return matchesCategory && matchesQuery;
      })
      .map((item, idx) => ({
        // freeze originalCategory once so chunking won't change labels later
        ...item,
        __index: idx,
        originalCategory:
          item.category ?? item.originalCategory ?? "Uncategorized",
      }));
  }, [query, selectedCategory]);

  // Build sequential sections from filtered posts — NO repeating/cycling
  const sections = useMemo(() => {
    // 🔥 If filtering or searching, show ALL blogs in ONE section
    if (selectedCategory !== "All" || query !== "") {
      return [filtered];
    }

    // Normal chunking only when NO filter and NO search
    const perSection = 10;
    const out = [];

    for (let i = 0; i < filtered.length; i += perSection) {
      out.push(filtered.slice(i, i + perSection));
    }

    return out;
  }, [filtered, selectedCategory, query]);

  const hrefFor = (b) => `/blog/${b.slug || b.id}`;

  // Helper: build CSS gradient string for scroll overlay using current progress
  const scrollOverlayStyle = () => {
    // tweak multiplier to control maximum darkness (0.0 .. 0.95)
    const maxTopOpacity = 0.85; // top of page maximum alpha
    const maxBottomOpacity = 0.95; // bottom of page maximum alpha
    const topAlpha = (scrollProgress * maxTopOpacity).toFixed(3);
    const bottomAlpha = (scrollProgress * maxBottomOpacity).toFixed(3);

    // subtle smooth gradient from top to bottom
    return `linear-gradient(to bottom, rgba(0,0,0,${topAlpha}) 0%, rgba(0,0,0,${bottomAlpha}) 100%)`;
  };

  return (
    <div
      className={`min-h-screen pb-20 ${poppins.className} bg-cover bg-center bg-no-repeat transition-colors duration-300`}
      style={{ background: bgStyle }}
    >
      {/* THE SCROLL-DRIVEN OVERLAY: covers the whole screen and darkens as you scroll */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none transition-[background] duration-300"
        style={{
          background: scrollOverlayStyle(),
        }}
      />

      {/* preserve your existing dark tint (kept for compatibility) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            typeof window !== "undefined" &&
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
              ? "linear-gradient(rgba(0,0,0,0.12), rgba(0,0,0,0.12))"
              : "transparent",
        }}
        aria-hidden
      />

      <div className="relative z-10">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0 block dark:hidden"
            style={{
              background:
                "linear-gradient(120deg, #dff6ff 0%, #d8c6ff 40%, #ffdff6 80%, #ffffff 100%), url('/images/hero-light.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
            aria-hidden
          >
            <div
              className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(255,255,255,0) 0%,  100%)",
              }}
            />
          </div>

          <div className="absolute inset-0 bg-white/10 dark:bg-transparent pointer-events-none" />

          <header className="relative z-10 w-full pt-20 pb-12 text-center">
            <div className="max-w-9xl mx-auto px-4">
              <p className="text-xs font-semibold tracking-widest text-pink-600 dark:text-pink-400 mb-4">
                BLOGS
              </p>

              <h1
                className="mx-auto max-w-3xl text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold font-roboto leading-tight
                            text-gray-900 dark:text-white drop-shadow-sm"
              >
                Blogs on
                <FlipWords
                  className="text-blue-700 dark:text-red-500 font-semibold font-montserrat"
                  words={[
                    "UI/UX",
                    "Artificial Intelligence",
                    "Interview Preparation",
                    "New Technologies",
                  ]}
                />{" "}
                <br />
                Gain Your Experience <br className="hidden sm:block" />
              </h1>
            </div>
          </header>

          {/* Promo tiles */}
          <div className="relative z-10 max-w-6xl mx-auto px-4 pb-8">
            <div className="mb-6">
              <div className="flex items-end gap-6">
                <h2 className="text-xs tracking-widest text-gray-700 dark:text-gray-300">
                  READ BY CATEGORY
                </h2>
              </div>
              <div className="mt-4 h-px bg-gray-200 dark:bg-gray-700" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {promo.map((p) => (
                <button
                  key={p.title}
                  onClick={() => setSelectedCategory(p.title)}
                  className={`relative block overflow-hidden rounded-2xl h-30 sm:h-48 lg:h-35 shadow-lg focus:outline-none
                    ${
                      norm(selectedCategory) === norm(p.title)
                        ? "ring-2 ring-indigo-500"
                        : ""
                    }`}
                  aria-label={`Select category ${p.title}`}
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  <div className="absolute left-6 bottom-6">
                    <span className="inline-block bg-white px-4 py-2 rounded-full text-sm font-medium shadow-sm text-gray-900">
                      {p.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-white dark:from-transparent to-transparent pointer-events-none" />
        </section>

        {/* MAIN */}
        <main className="max-w-6xl mx-auto px-4 -mt-6">
          {/* Search + Filters */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="flex gap-3 w-full sm:w-auto">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search blogs..."
                className="flex-1 w-full sm:w-[360px] px-4 py-3
                           border-0 border-b border-gray-300 bg-transparent
                           placeholder-gray-400 text-gray-800
                           dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-500
                           focus:outline-none focus:border-gray-500"
              />
              <button
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
                className="px-4 py-3 rounded-xl bg-white border border-gray-200 shadow-sm text-sm
                           dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
              >
                Clear
              </button>
            </div>

            <div className="flex items-center gap-3 justify-start w-full sm:w-auto">
              <button
                onClick={() => setShowFilters((s) => !s)}
                className="px-3 py-2 rounded-xl border bg-white text-sm shadow-sm flex items-center gap-2 w-auto
                           dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
              >
                <svg
                  className={`w-4 h-4`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M10 12h10M6 18h8"
                  />
                </svg>
                Filters
              </button>

              {selectedCategory !== "All" && (
                <div className="flex items-center gap-2 px-3 py-2 bg-indigo-600 text-white rounded-full text-sm">
                  <span className="truncate max-w-xs">{selectedCategory}</span>
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className="w-6 h-6 rounded-full bg-white text-indigo-600 flex items-center justify-center ml-1"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 w-full lg:w-2/3">
              <div className="flex gap-2 lg:gap-3 flex-wrap py-2">
                {categories.map((c) => {
                  const active = norm(selectedCategory) === norm(c);
                  return (
                    <button
                      key={c}
                      onClick={() => setSelectedCategory(active ? "All" : c)}
                      className={`whitespace-nowrap px-3 py-2 rounded-full text-sm border transition
                        ${
                          active
                            ? "bg-indigo-600 text-white border-indigo-600"
                            : "bg-white text-gray-800 border-gray-300 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700"
                        }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Render sequential sections (no repetition) */}
          {sections.length === 0 ? (
            <div className="py-16 text-center text-gray-500 dark:text-gray-400">
              No posts found.
            </div>
          ) : (
            sections.map((chunk, idx) => {
              const featured = chunk[0] || null;
              const gridItems = chunk.slice(1); // show all except featured

              return (
                <section key={`section-${idx}`} className="mt-8 mb-12">
                  {/* Featured: IMAGE LEFT | CONTENT RIGHT */}
                  {featured && (
                    <div className="border-t pt-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        <Link href={hrefFor(featured)} legacyBehavior>
                          <a className="block rounded-2xl overflow-hidden shadow-lg">
                            <img
                              src={featured.image}
                              alt={featured.title}
                              className="w-full h-60 md:h-[260px] lg:h-[280px] object-cover rounded-2xl"
                            />
                          </a>
                        </Link>

                        <div className="pl-0 md:pl-6">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-xs font-medium uppercase text-sky-600 bg-sky-100 px-3 py-1 rounded-full">
                              {featured.originalCategory ||
                                featured.category ||
                                "Uncategorized"}
                            </span>
                            <time className="text-xs text-gray-400">
                              {featured.date}
                            </time>
                          </div>

                          <Link href={hrefFor(featured)} legacyBehavior>
                            <a className="group block">
                              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight hover:underline">
                                {featured.title}
                              </h2>

                              <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl">
                                {featured.shortDesc || featured.excerpt || ""}
                              </p>

                              <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                                {featured.date} •{" "}
                                {featured.readTime || "— read"}
                              </div>
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Grid of 6 items below */}
                  <div className="mt-8">
                    <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
                      RECENT POSTS
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
                      {gridItems.length === 0 ? (
                        <div className="col-span-full text-center text-gray-500 dark:text-gray-400 py-12">
                          No blogs found.
                        </div>
                      ) : (
                        gridItems.map((blog) => (
                          <div key={blog.__index} className="w-full">
                            <Link href={hrefFor(blog)} legacyBehavior>
                              <a className="block">
                                <BlogCard blog={{ ...blog }} />
                              </a>
                            </Link>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </section>
              );
            })
          )}
        </main>
      </div>
      <div className="mt-20 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 text-white px-6 py-12 sm:px-8 text-center">
        <p className="text-xs uppercase tracking-wide text-gray-300">
          Get started Learning withshivam for free
        </p>

        <h3 className="mt-3 text-2xl sm:text-2xl font-bold">
          Stop wasting time & start collecting <br/> user feedback
        </h3>

        <p className="mt-3 text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
          Keep track of feature requests and understand which feedback
          carries the most impact and should be prioritized.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="https://whatsapp.com/channel/0029VbAmqU94dTnI0nAUJV09"
            className="px-6 py-3 rounded-lg bg-white text-gray-900 font-semibold hover:bg-gray-100"
          >
            Join Now
          </Link>
          <Link
            href="/demo"
            className="px-6 py-3 rounded-lg border border-gray-400 text-white hover:bg-white/10"
          >
            See New Blogs and Updates
          </Link>
        </div>
      </div>
    </div>
  );
}
