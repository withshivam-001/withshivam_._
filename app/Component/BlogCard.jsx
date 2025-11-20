import Link from "next/link";

export default function BlogCard({ blog }) {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="block rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition-all"
    >
      {/* MAKE IMAGE CLICKABLE */}
      <img
        src={blog.image}
        className="w-full h-48 object-cover cursor-pointer"
      />

      <div className="p-4 bg-white dark:bg-transparent cursor-pointer">
        <p className="text-xs text-purple-600 mb-1">{blog.category}</p>

        <h2 className="font-semibold text-[1.2rem] group-hover:text-purple-600">
          {blog.title}
        </h2>

        <p className="text-sm opacity-70 mt-2">{blog.shortDesc}</p>

        <div className="text-xs opacity-60 mt-3">
          {blog.date} • {blog.readTime}
        </div>
      </div>
    </Link>
  );
}
