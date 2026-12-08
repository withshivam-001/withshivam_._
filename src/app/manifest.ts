import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profile.name, short_name: "withshivam", start_url: "/", display: "standalone",
    background_color: "#f7f3ed", theme_color: "#f7f3ed",
    icons: [
      { src: "/icons/portfolio-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/portfolio-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
