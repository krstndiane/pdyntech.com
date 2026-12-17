import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Single-page site: the old routes point at their section on "/".
  async redirects() {
    return ["projects", "recognition", "about", "contact"].map((id) => ({
      source: `/${id}`,
      destination: `/#${id}`,
      permanent: true,
    }));
  },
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
