import type { NextConfig } from "next";

// Static export: Cloudflare Pages serves the `out/` folder as plain files.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: false,
};

export default nextConfig;
