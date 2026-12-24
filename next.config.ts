import type { NextConfig } from "next";

function cmsImagePatterns() {
  const url = process.env.CMS_API_URL;
  if (!url) return [];
  const u = new URL(url);
  return [{ protocol: u.protocol.replace(":", "") as "http" | "https", hostname: u.hostname, port: u.port, pathname: "/storage/**" }];
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // app/global-not-found.tsx: with one root layout per language there is no shared one to hold a 404 page.
  experimental: { globalNotFound: true },
  images: {
    qualities: [75, 85],
    formats: ["image/avif", "image/webp"],
    // Images uploaded through the dashboard are served by the Laravel backend.
    remotePatterns: cmsImagePatterns(),
    // The local Laravel server runs on localhost; allow it only in development.
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
