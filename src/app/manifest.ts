import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profile.name, short_name: "withshivam", start_url: "/", display: "standalone",
    background_color: "#ab361e", theme_color: "#ab361e",
    icons: [
      { src: "/icons/portfolio-192.png?v=shivam-red", sizes: "192x192", type: "image/png" },
      { src: "/icons/portfolio-512.png?v=shivam-red", sizes: "512x512", type: "image/png" },
      { src: "/icons/shivam-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
