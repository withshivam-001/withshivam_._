// app/author/shivam-vishwakarma/page.jsx
"use client";

import Link from "next/link";
import blogs from "../../data/blogs.json";

export default function AuthorPage() {
  const authorName = "Shivam Vishwakarma";

  const norm = (v) => (v ? String(v).toLowerCase().trim() : "");

  const postsByAuthor = (blogs || [])
    .filter(
      (b) =>
        (b.authorSlug && norm(b.authorSlug) === "shivam-vishwakarma") ||
        (b.author && norm(b.author).includes(norm(authorName)))
    )
    .sort((a, b) => {
      if (a.date && b.date) return new Date(b.date) - new Date(a.date);
      return 0;
    });

  const MAX = 25;
  const shown = postsByAuthor.slice(0, MAX);
  const featured = shown.length ? shown[0] : null;
  const gridItems = shown.slice(1);

  // -----------------------------
  // 🌙 SYSTEM-THEME BLUE GRADIENT
  // -----------------------------
  const isDark =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const lightGradient = `
    radial-gradient(600px 400px at 12% 12%, rgba(200, 230, 255, 0.95) 0%, rgba(200,230,255,0) 40%),
    radial-gradient(520px 380px at 88% 18%, rgba(180, 210, 255, 0.95) 0%, rgba(180,210,255,0) 45%),
    linear-gradient(180deg, rgba(240,248,255,1) 0%, rgba(255,255,255,1) 60%)
  `;

  const darkGradient = `
  radial-gradient(600px 400px at 12% 12%, rgba(0, 0, 0, 0.55) 0%, rgba(0,0,0,0) 40%),
  radial-gradient(520px 380px at 88% 18%, rgba(25, 25, 25, 0.55) 0%, rgba(25,25,25,0) 45%),
  linear-gradient(180deg, rgba(10,10,10,1) 0%, rgba(20,20,20,1) 60%)
`;

  const author = {
    name: authorName,
    role: "Web Developer & UI/UX Designer",
    bio:
      "I'm Shivam — a modern Web Developer and UI/UX Designer. I build fast, responsive Next.js websites and thoughtful interfaces.",
    avatar: "/images/BGBG1.png",
    coverGradient: isDark ? darkGradient : lightGradient,
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* HERO */}
      <div
        className="w-full pt-28 pb-12 flex flex-col items-center text-center relative overflow-hidden"
        style={{ background: author.coverGradient }}
      >
        {/* halo behind avatar */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: 72,
            left: "50%",
            transform: "translateX(-50%)",
            width: 120,
            height: 120,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.0) 45%)",
            filter: "blur(10px)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <div className="relative z-10 object-cover">
          <img
            src={author.avatar}
            alt={author.name}
           className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 mx-auto shadow-xl object-cover"   
          />
        </div>

        <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white z-10">
          {author.name}
        </h1>

        <p className="mt-2 text-sm font-semibold text-sky-600 uppercase tracking-wider z-10">
          {author.role}
        </p>

        <p className="mt-4 text-gray-700 dark:text-gray-300 max-w-2xl px-4 text-base sm:text-lg z-10">
          {author.bio}
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-12">
        {/* FEATURED */}
        {featured ? (
          <section className="border-t pt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <Link
                href={`/blog/${featured.slug || featured.id}`}
                className="block rounded-2xl overflow-hidden shadow-lg"
              >
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-[260px] object-cover rounded-2xl"
                />
              </Link>

              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-medium uppercase text-sky-600 bg-sky-100 px-3 py-1 rounded-full">
                    {featured.category || "Uncategorized"}
                  </span>
                  <time className="text-xs text-gray-400">{featured.date}</time>
                </div>

                <Link
                  href={`/blog/${featured.slug || featured.id}`}
                  className="group block"
                >
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight hover:underline">
                    {featured.title}
                  </h2>

                  <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl">
                    {featured.shortDesc || featured.excerpt || ""}
                  </p>

                  <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                    {featured.date} • {featured.readTime || "— read"}
                  </div>
                </Link>
              </div>
            </div>
          </section>
        ) : (
          <div className="py-12 text-center text-gray-500">No posts yet.</div>
        )}

        {/* GRID */}
        <div className="mt-10">
          <h3 className="mb-6 text-lg font-semibold text-gray-900 dark:text-gray-100">
            More posts by {author.name}
          </h3>

          {gridItems.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 dark:text-gray-400 py-12">
              No more posts.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
              {gridItems.map((p) => (
                <article key={p.slug || p.id} className="w-full">
                  <Link
                    href={`/blog/${p.slug || p.id}`}
                    className="block rounded-lg overflow-hidden shadow-sm bg-white dark:bg-gray-900"
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-44 object-cover"
                    />
                    <div className="p-4">
                      <div className="text-xs text-sky-600 font-medium mb-2">
                        {p.category}
                      </div>
                      <h4 className="text-md font-semibold text-gray-900 dark:text-white">
                        {p.title}
                      </h4>
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                        {p.shortDesc || p.excerpt}
                      </p>
                      <div className="mt-3 text-xs text-gray-500">{p.date}</div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>

        {postsByAuthor.length > MAX && (
          <div className="mt-6 text-center text-sm text-gray-500">
            Showing {MAX} of {postsByAuthor.length} posts by {author.name}.
          </div>
        )}
      </div>
    </div>
  );
}
