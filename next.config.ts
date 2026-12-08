import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Editorial photography is shown large; allow a higher quality step for hero images.
    qualities: [70, 85],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2560],
  },
};

export default nextConfig;
