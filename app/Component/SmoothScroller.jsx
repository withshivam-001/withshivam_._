export default function SmoothScroller() {
  return (
    <div className="overflow-hidden whitespace-nowrap w-full">
      <div className="animate-scroll inline-block">
        <span className="text-[80px] sm:text-[140px] font-bold text-blue-400 px-4">
          Data driven user focused • Data driven user focused • Data driven user focused •
        </span>
      </div>

      {/* Duplicate for seamless loop */}
      <div className="animate-scroll inline-block">
        <span className="text-[60px] font-bold text-blue-400 px-4">
          Data driven user focused • Data driven user focused • Data driven user focused •
        </span>
      </div>
    </div>
  );
}
