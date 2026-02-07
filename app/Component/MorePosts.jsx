import Link from "next/link";
import Image from "next/image";
import blogs from "@/app/data/blogs.json";

// ✅ Helper: shuffle array
function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function MorePosts({ currentSlug }) {
  // ❌ current post hatao
  const filteredBlogs = blogs.filter(
    (blog) => blog.slug !== currentSlug
  );

  // ✅ random order + sirf 3 posts
  const morePosts = shuffleArray(filteredBlogs).slice(0, 3);

  return (
    <section className="mt-24">
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl font-bold mb-10">
        More Posts
      </h2>

      {/* Posts Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {morePosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group"
          >
            {/* Image */}
            <div className="relative h-40 sm:h-30 rounded-xl overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-105 transition duration-300"
              />
            </div>

            {/* Meta */}
            <div className="mt-4">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded-full">
                  {post.category}
                </span>
                <span>—</span>
                <span>{post.date}</span>
              </div>

              {/* Title */}
              <h3 className="mt-3 text-base font-semibold text-gray-900 dark:text-gray-100 leading-snug group-hover:underline">
                {post.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                {post.shortDesc}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* BIG CTA BLOCK */}
      <div className="mt-20 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 text-white px-6 py-12 sm:px-8 text-center">
        <p className="text-xs uppercase tracking-wide text-gray-300">
          Get started with Supahub for free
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
            href="/signup"
            className="px-6 py-3 rounded-lg bg-white text-gray-900 font-semibold hover:bg-gray-100"
          >
            Sign up for free
          </Link>
          <Link
            href="/demo"
            className="px-6 py-3 rounded-lg border border-gray-400 text-white hover:bg-white/10"
          >
            See Regular Blog 
          </Link>
        </div>
      </div>
    </section>
  );
}
