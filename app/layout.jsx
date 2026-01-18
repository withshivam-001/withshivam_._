import "./globals.css";
import Header from "./Component/Header";
import Footer from "./Component/Footer";
import { Inter } from "next/font/google";
import CustomCursor from "./Component/CustomCurser";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"] });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-white text-black dark:bg-black dark:text-white transition-colors duration-500`}
      >
        {/* FULL SCREEN WRAPPER */}
        <div className="min-h-screen w-full flex flex-col overflow-x-hidden">
          
          {/* HEADER (TOP) */}
          <Header />

          {/* MAIN CONTENT (NORMAL SCROLL) */}
          <main className="w-full flex-1">
            {children}
          </main>

          {/* FOOTER (BOTTOM) */}
          <Footer />
        </div>

        <CustomCursor />
      </body>
    </html>
  );
}
