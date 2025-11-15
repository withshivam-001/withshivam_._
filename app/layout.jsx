import "./globals.css";
import Header from "./Component/Header";
import { Inter } from "next/font/google";
import ClientLayout from "./ClientLayout";
import CustomCursor from "./Component/CustomCurser";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata = {
  title: "withshivam_._",
  description: "Project Dashboard by Shivam",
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
