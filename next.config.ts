import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    // The trailer facade falls back to YouTube's own poster frame until a
    // still from the film is supplied.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },

  // Keep local Webpack previews styled like the Turbopack production build.
  webpack(config) {
    config.module.rules.push({
      test: /globals\.css$/,
      enforce: "pre",
      use: ["@tailwindcss/turbopack"],
    });
    return config;
  },

  // The site is fully static. No dynamic data means no need for the newer
  // caching model; keep the build simple and prerender everything.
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
