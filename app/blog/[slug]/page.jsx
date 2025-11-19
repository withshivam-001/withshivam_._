import blogs from "@/app/data/blogs.json";
import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default async function BlogPage({ params }) {
  // IMPORTANT: params is a promise in this environment, so await it
  const { slug } = await params;

  // debug: helpful while developing (will show in server console)
  console.log("Requested blog slug:", slug);

  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    // Friendly 404 UI for missing blog
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-500">Blog not found</h1>
        <p className="mt-4 text-gray-600">
          We couldn't find a blog with the slug <strong>{slug}</strong>.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Check <code>app/data/blogs.json</code> and confirm the slug exists.
        </p>
        <Link href="/" className="mt-6 inline-block text-blue-600 hover:underline">
          Go back home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* Category */}
      <div className="flex justify-center mb-3">
        <span className="text-[10px] sm:text-xs px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 dark:text-gray-300">
          {blog.category}
        </span>
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center leading-tight">
        {blog.title}
      </h1>

      {/* Short Description */}
      <p className="text-center text-gray-500 dark:text-gray-400 mt-4 text-sm sm:text-base max-w-2xl mx-auto">
        {blog.shortDesc}
      </p>

      {/* Author */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
        <img
          src={blog.authorImg || "/images/Linkedin2.png"}
          width={40}
          height={40}
          className="rounded-full"
          alt={blog.author}
        />
        <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 text-center sm:text-left">
          <Link
            href={`/author/${blog.authorSlug}`}
            className="font-semibold text-gray-800 dark:text-gray-100 hover:underline"
          >
            {blog.author}
          </Link>
          <p>Updated on {blog.date}</p>
        </div>
      </div>

      {/* Large Hero Image */}
      <div className="mt-8 rounded-xl overflow-hidden shadow-lg">
        <Image
          src={blog.image}
          alt={blog.title}
          width={1200}
          height={600}
          className="w-full h-[220px] sm:h-80 md:h-[420px] object-cover"
        />
      </div>

      {/* Content */}
      <div className="mt-10 space-y-8 sm:space-y-10 leading-relaxed text-base sm:text-lg text-gray-800 dark:text-gray-300">
        {blog.content.map((section, index) => (
          <div key={index}>
            <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
              {section.heading}
            </h2>

            <div className="text-gray-600 dark:text-gray-400 text-sm sm:text-base markdown-body">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {section.text}
              </ReactMarkdown>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
