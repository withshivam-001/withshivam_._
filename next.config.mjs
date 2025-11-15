/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    allowedDevOrigins: [
      "http://localhost:3000",
      "http://192.168.1.10:3000", // replace with your actual IP
    ],
  },
};

export default nextConfig;
