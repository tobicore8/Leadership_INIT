import type { NextConfig } from "next";

// GitHub Pages build: `PAGES_BASE_PATH=/Leadership_INIT npm run build` writes a static site to `out/`.
// Local `npm run build && npm start` is unchanged.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(basePath
    ? { output: "export", basePath, trailingSlash: true, images: { unoptimized: true } }
    : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
