import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Served from /Portfolio on both github.io and srikanth-dev.me.
  basePath: "/Portfolio",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
