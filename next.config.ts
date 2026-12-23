import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Every visible language has its own root layout, so 404s need their own page.
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
