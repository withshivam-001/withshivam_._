"use client";

import { useEffect, useRef } from "react";

export function ContactVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const resume = () => {
      if (document.hidden || video.error) return;
      video.muted = true;
      if (video.paused) void video.play().catch(() => {
        video.dataset.playing = "false";
      });
      else if (video.readyState >= 3) video.dataset.playing = "true";
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) resume();
    });
    observer.observe(video);
    resume();
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("pageshow", resume);
    window.addEventListener("pointerdown", resume);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("pageshow", resume);
      window.removeEventListener("pointerdown", resume);
    };
  }, []);

  return (
    <video className="contact-loop" ref={ref} src={src} autoPlay muted loop playsInline aria-hidden="true"
      disablePictureInPicture
      onPlaying={event => { event.currentTarget.dataset.playing = "true"; }}
      onError={event => { event.currentTarget.dataset.playing = "false"; }}
    />
  );
}
