import Link from "next/link";

export default function BlogCard({ blog }) {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="block rounded-3xl overflow-hidden bg-tranparent dark:bg-transparent hover:-translate-y-1 transition-all duration-300"
    >
      {/* IMAGE */}
      <div className="w-full h-48 overflow-hidden rounded-3xl">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover rounded-3xl"
        />
      </div>

      {/* CONTENT */}
      <div className="p-3">
        {/* CATEGORY */}
        <p className="text-xs uppercase tracking-wide bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full inline-block mb-3">
          {blog.category}
        </p>

        {/* TITLE */}
        <h2 className="font-bold text-xl leading-snug text-gray-900 dark:text-gray-100 mb-2">
          {blog.title}
        </h2>

        {/* SHORT DESCRIPTION */}
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {blog.shortDesc}
        </p>

        {/* DATE & READ TIME */}
        <div className="text-xs text-gray-500 dark:text-gray-500 mt-4">
          {blog.date} • {blog.readTime}
        </div>
      </div>
    </Link>
  );
}
