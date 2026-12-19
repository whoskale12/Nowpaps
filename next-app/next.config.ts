import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* cacheComponents and partialPrefetching disabled: they conflict with dynamic routes that access `params` */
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
