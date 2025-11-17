"use client";

export const metadata = {
  title: "Blogs | Shivam - Web Development & UI/UX Articles",
  description:
    "Read blogs on web development, Next.js tutorials, UI/UX design tips, coding guides, and personal growth as a developer.",
  keywords: [
    "web development blogs",
    "ui ux blogs",
    "nextjs tutorials",
    "frontend blogs",
    "developer articles",
    "shivam blogs"
  ],
};


export default function AppShowcaseScroll() {
  return (
    <div className="relative w-full overflow-hidden py-16 bg-[#0f0c1f]">
      {/* Fade Left */}
      <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-[#0f0c1f] to-transparent z-20"></div>

      {/* Fade Right */}
      <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-[#0f0c1f] to-transparent z-20"></div>

      <h2 className="text-center text-white text-4xl font-semibold mb-12 text-mo">
        Made with FlutterFlow
      </h2>
    </div>
  );
}
