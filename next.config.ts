import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds a server-less demo (e.g. GitHub Pages): see scripts/build-static.mjs.
const staticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  ...(staticExport
    ? { output: "export" as const, basePath, trailingSlash: true, images: { unoptimized: true } }
    : // Next 16.3 + Vercel's adapter skips next-server.js.nft.json when standalone
      // is on; Vercel ignores standalone anyway. Keep it for Docker / self-host.
      process.env.VERCEL
      ? {}
      : { output: "standalone" as const }),
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    turbopackMinify: false,
  },
};

export default nextConfig;
