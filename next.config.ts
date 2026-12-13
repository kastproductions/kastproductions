import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  experimental: {
    /* Each language has its own root layout (ADR-0009), so the 404 is
     * `src/app/global-not-found.tsx`, which renders the whole document. */
    globalNotFound: true,
  },
};

export default nextConfig;
