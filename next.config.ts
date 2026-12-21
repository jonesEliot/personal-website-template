import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Le Dockerfile met STANDALONE=true : le site tient alors dans .next/standalone
  output: process.env.STANDALONE ? "standalone" : undefined,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
