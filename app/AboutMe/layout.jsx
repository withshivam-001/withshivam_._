"use client";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen w-full flex items-center justify-center bg-white dark:bg-black">
        {/* Center wrapper */}
        <div className="w-full flex justify-center">
          {children}
        </div>
      </body>
    </html>
  );
}
