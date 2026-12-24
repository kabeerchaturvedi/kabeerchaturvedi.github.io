import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages only serves files, so the whole site is built to `out/`.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
