import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";

const redirects = {
  "/resume": "/services",
  "/AboutMe": "/about",
  "/Projects": "/works",
  "/ContactMe": "/contact",
  "/SocialProfiles": "/contact#socials",
  "/ForYou": "/works",
  "/services/frontend-development": "/services/ui-ux-design",
  "/services/api-database-integration": "/services/ecommerce",
  "/Figma": "/services/ui-ux-design",
  "/FigmaDesigns": "/services/ui-ux-design",
  "/Support": "/services/website-optimization",
  "/Blogs": "/blog",
  "/Component": "/works",
  "/manifest.json": "/manifest.webmanifest",
};

// Public files may live on the CDN rather than the function filesystem.
const screenDirectory = join(process.cwd(), "public/images/projects/screens");
const config: NextConfig = {
  env: {
    PROJECT_SCREEN_FILES: JSON.stringify(
      existsSync(screenDirectory) ? readdirSync(screenDirectory) : [],
    ),
  },
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
  agentRules: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    return Object.entries(redirects).map(([source, destination]) => ({
      source, destination, permanent: true,
    }));
  },
};

export default config;
