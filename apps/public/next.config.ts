import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@mama-gee/shared"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
};

export default nextConfig;
