// app/(...) / BlogPage.jsx (replace your existing file)
import blogs from "@/app/data/blogs.json";
import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
// If you created a client LottiePlayer earlier, you can import it dynamically:
// import dynamic from "next/dynamic";
// const LottiePlayer = dynamic(() => import("@/components/LottiePlayer"), { ssr: false });
import MorePosts from "../../Component/MorePosts";


export default async function BlogPage({ params }) {
  const { slug } = await params;
  console.log("Requested blog slug:", slug);
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-500">Blog not found</h1>
        <p className="mt-4 text-gray-600">
          We couldn't find a blog with the slug <strong>{slug}</strong>.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Check <code>app/data/blogs.json</code> and confirm the slug exists.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block text-blue-600 hover:underline"
        >
          Go back home
        </Link>
      </div>
    );
  }

  // Helper: detect embed URL (youtube/vimeo/lottie.host)
  const isEmbedUrl = (url) => {
    if (!url || typeof url !== "string") return false;
    const hosts = [
      "youtube.com",
      "youtu.be",
      "vimeo.com",
      "lottie.host",
      "player.vimeo.com",
    ];
    try {
      const u = new URL(url);
      return hosts.some((h) => u.hostname.includes(h));
    } catch (e) {
      return false;
    }
  };

  // Helper: is likely a video file
  const isVideoFile = (src) => {
    if (!src || typeof src !== "string") return false;
    return /\.(mp4|webm|ogg)(\?.*)?$/.test(src.toLowerCase());
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 mt-10">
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
      <div className="flex flex-col sm:flex-row items-center justify-center cover gap-3 mt-6">
        <img
          src={blog.authorImg || "/images/BGBG1.png"}
          width={40}
          height={40}
          className="rounded-full object-cover "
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
      {blog.image && (
        <div className="mt-8 rounded-xl overflow-hidden shadow-lg">
          <Image
            src={blog.image}
            alt={blog.title}
            width={1200}
            height={600}
            className="w-full h-[220px] sm:h-80 md:h-[420px] object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="mt-10 space-y-8 sm:space-y-10 leading-relaxed text-base sm:text-lg text-gray-800 dark:text-gray-300">
        {blog.content.map((section, index) => (
          <div key={index}>
            {/* Section heading */}
            {section.heading && (
              <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
                {section.heading}
              </h2>
            )}

            {/* 1) Lottie embed (string) or local Lottie */}
            {section.lottie && (
              <div className="my-6">
                {/* if it's a simple URL (like lottie.host) render iframe */}
                {typeof section.lottie === "string" &&
                isEmbedUrl(section.lottie) ? (
                  <div className="w-full rounded-lg overflow-hidden">
                    <iframe
                      src={section.lottie}
                      title={section.heading || `lottie-${index}`}
                      className="w-full h-64 sm:h-80 md:h-96"
                      loading="lazy"
                      frameBorder="0"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  // If you want to support local Lottie JSON using a client LottiePlayer,
                  // you could render <LottiePlayer src={section.lottie} /> here.
                  // For now, if it's an object, show a small fallback box:
                  <div className="w-full h-48 flex items-center justify-center bg-gray-50 dark:bg-gray-900 rounded">
                    <span className="text-sm text-gray-500">
                      Lottie animation (provide URL or use a LottiePlayer)
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* 2) Video support (string or object) */}
            {section.video && (
              <div className="my-6">
                {typeof section.video === "string" ? (
                  // string -> either embed URL or file path
                  isEmbedUrl(section.video) ? (
                    <div className="w-full aspect-video rounded-lg overflow-hidden">
                      <iframe
                        src={section.video}
                        title={section.heading || `video-${index}`}
                        className="w-full h-full"
                        loading="lazy"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : isVideoFile(section.video) ? (
                    <video
                      src={section.video}
                      controls
                      className="w-full rounded-lg"
                      poster={section.poster || undefined}
                    >
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    // fallback: render as iframe if it looks like an external player
                    <div className="w-full aspect-video rounded-lg overflow-hidden">
                      <iframe
                        src={section.video}
                        title={section.heading || `video-${index}`}
                        className="w-full h-full"
                        loading="lazy"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  )
                ) : section.video.type === "embed" ? (
                  <div className="w-full aspect-video rounded-lg overflow-hidden">
                    <iframe
                      src={section.video.src}
                      title={section.heading || `video-${index}`}
                      className="w-full h-full"
                      loading="lazy"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : section.video.type === "file" ? (
                  <div>
                    <video
                      src={section.video.src}
                      controls={section.video.controls ?? true}
                      autoPlay={section.video.autoplay ?? false}
                      loop={section.video.loop ?? false}
                      muted={section.video.muted ?? false}
                      poster={section.video.poster ?? undefined}
                      className="w-full rounded-lg"
                    >
                      {section.video.captions && (
                        <track
                          kind="captions"
                          src={section.video.captions}
                          srcLang="en"
                          label="English"
                          default
                        />
                      )}
                      Your browser does not support the video tag.
                    </video>
                  </div>
                ) : null}
              </div>
            )}

            {/* 3) Image for section (optional) */}
            {section.image && (
              <div className="my-8">
                <img
                  src={
                    section.image.startsWith("/")
                      ? section.image
                      : `/${section.image}`
                  }
                  alt={section.heading || `section-image-${index}`}
                  className="w-full rounded-lg object-cover"
                />
              </div>
            )}

            {/* Markdown text */}
            {/* Section Text (Markdown support) */}
            {section.text && (
              <div className="text-gray-600 dark:text-gray-400 text-sm sm:text-base markdown-body">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {section.text}
                </ReactMarkdown>
              </div>
            )}

            {/* Description */}
            {section.description && (
              <p className="mt-4 text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                {section.description}
              </p>
            )}

            {/* Bullet Points */}
            {Array.isArray(section.bulletPoints) &&
              section.bulletPoints.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm sm:text-base">
                  {section.bulletPoints.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                    >
                      <span className="text-green-500 font-bold">✓</span>
                      <span>{item.replace(/^✓\s*/, "")}</span>
                    </li>
                  ))}
                </ul>
              )}

            {/* Tips */}
            {Array.isArray(section.tips) && section.tips.length > 0 && (
              <div className="mt-5">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200 mb-2">
                  Tips
                </h3>
                <ul className="space-y-2 text-sm sm:text-base">
                  {section.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-blue-500 font-bold">•</span>
                      <span className="text-gray-700 dark:text-gray-300">
                        {tip}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tools */}
            {Array.isArray(section.tools) && section.tools.length > 0 && (
              <div className="mt-5">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200 mb-2">
                  Tools
                </h3>
                <ul className="space-y-2 text-sm sm:text-base">
                  {section.tools.map((tool, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-purple-500 font-bold">•</span>
                      <span className="text-gray-700 dark:text-gray-300">
                        {tool}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Remarks (already supported) */}
            {Array.isArray(section.remarks) && section.remarks.length > 0 && (
              <ul className="mt-4 list-disc list-inside text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                {section.remarks.map((remark, rIndex) => (
                  <li key={rIndex}>{remark}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
              <MorePosts currentSlug={blog.slug} />
      </div>
    </div>
  );
}
