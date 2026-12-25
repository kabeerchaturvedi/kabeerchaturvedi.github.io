import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages only serves files, so the whole site is built to `out/`.
  output: "export",
  // Each language becomes a folder with its own index.html, such as out/hi/index.html.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
