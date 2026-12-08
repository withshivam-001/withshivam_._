import type { NextConfig } from "next";

const redirects = {
  "/AboutMe": "/about",
  "/Projects": "/works",
  "/ContactMe": "/contact",
  "/SocialProfiles": "/contact#socials",
  "/ForYou": "/works",
  "/Figma": "/services/frontend-development",
  "/FigmaDesigns": "/services/frontend-development",
  "/Support": "/services/website-optimization",
  "/Blogs": "/blog",
  "/Component": "/works",
  "/manifest.json": "/manifest.webmanifest",
};

const config: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    return Object.entries(redirects).map(([source, destination]) => ({
      source, destination, permanent: true,
    }));
  },
};

export default config;
