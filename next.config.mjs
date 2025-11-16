import withPWA from "@ducanh2912/next-pwa";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // FIX 1: Silence Turbopack error
  turbopack: {},

  // FIX 2: Allow Dev Origins
  devIndicators: {
    allowedOrigins: [
      "http://localhost:3000",
      "http://192.168.1.14:3000",
    ],
  },
};

export default withPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
})(nextConfig);
