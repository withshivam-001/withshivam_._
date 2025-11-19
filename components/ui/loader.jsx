// components/ui/loader.jsx
"use client";

export default function Loader({ className = "" }) {
  return (
    <div
      className={`flex items-center justify-center w-full h-full ${className}`}
      aria-hidden="true"
    >
      <iframe
        src="https://lottie.host/embed/fc26f0df-9459-4498-b6c1-701be11c897b/Ty7EbiJsqA.lottie"
        className="w-[300px] h-[300px] border-none"
        allowFullScreen
        title="Startup loader"
      />
    </div>
  );
}
