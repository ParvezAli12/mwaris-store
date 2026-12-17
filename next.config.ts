import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Re-check replaced images after a minute instead of hours
    minimumCacheTTL: 60,
  },
  /* config options here */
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
