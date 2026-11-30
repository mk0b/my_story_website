import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pure static export for GitHub Pages (writes to ./out)
  output: "export",
  // GitHub Pages has no image optimization server
  images: { unoptimized: true },
  // Emit /path/index.html so Pages serves clean URLs
  trailingSlash: true,
};

export default nextConfig;
