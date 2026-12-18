import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Single-page site: the old routes point at their section on "/".
  // Recognition was folded into the project showcase (each card carries
  // its award), so /recognition lands on #projects.
  async redirects() {
    return [
      ...["projects", "about", "contact"].map((id) => ({
        source: `/${id}`,
        destination: `/#${id}`,
        permanent: true,
      })),
      { source: "/recognition", destination: "/#projects", permanent: true },
    ];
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
