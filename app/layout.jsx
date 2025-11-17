import "./globals.css";
import Header from "./Component/Header";
import { Inter } from "next/font/google";
import ClientLayout from "./ClientLayout";
import CustomCursor from "./Component/CustomCurser";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata = {
  title: "withshivam | Web Developer & UI/UX Designer Portfolio",
  description:
    "I'm Shivam, a modern Web Developer and UI/UX Designer. I build fast, responsive Next.js websites, creative UI designs, and professional web experiences. Explore my projects, blogs, and Figma designs.",
  keywords: [
    "web developer portfolio",
    "frontend developer",
    "nextjs developer",
    "ui ux designer",
    "figma designer",
    "portfolio website",
    "react developer",
    "shivam developer",
    "withshivam"
  ],
  authors: [{ name: "Shivam" }],
  openGraph: {
    title: "Shivam | Web Developer & UI/UX Designer",
    description:
      "Explore my developer portfolio, UI/UX designs, projects, and blogs. Built with Next.js.",
    url: "https://www.withshivam.site",
    siteName: "withshivam.site",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-white text-black dark:bg-black dark:text-white transition-colors duration-500`}
      >
        <ClientLayout>
          <Header />

          {/* Indigo Cosmos Background Wrapper */}
          <div className="min-h-screen w-full relative">
            {/* Indigo Cosmos Background with Top Glow */}
            <div
              className="absolute inset-0 z-0"
              style={{
                background:
                  "radial-gradient(circle at top, rgba(99, 102, 241, 0.2), transparent 70%), url('/indigo-cosmos-bg.png')",
              }}
            ></div>

            {/* Main Content */}
            <main className="relative z-10 max-w-full py-22">
              {children}
            </main>
          </div>
        </ClientLayout>
        <CustomCursor />
      </body>
    </html>
  );
}
