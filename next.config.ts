import type { NextConfig } from "next";

function cmsImagePatterns() {
  const url = process.env.CMS_API_URL;
  if (!url) return [];
  const u = new URL(url);
  return [{ protocol: u.protocol.replace(":", "") as "http" | "https", hostname: u.hostname, port: u.port, pathname: "/storage/**" }];
}

// Pages of the previous WordPress site that have no page at the same address here.
const OLD_SITE_PATHS: [from: string, to: string][] = [
  ["/technology", "/equipment"],
  ["/journal", "/"],
  ["/ar/الخدمات", "/ar/services"],
  ["/ar/التقنية", "/ar/equipment"],
  ["/ar/من-نحن", "/ar/about"],
  ["/ar/تواصل-معنا", "/ar/contact"],
  ["/ar/المدوّنة", "/ar"],
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // app/global-not-found.tsx: with one root layout per language there is no shared one to hold a 404 page.
  experimental: {
    globalNotFound: true,
    // GoDaddy's preview runs `next dev` where only the app's own port may be opened; the default
    // (child processes that talk over a local port) fails there, so CSS is compiled in threads.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  // The preview address, so its pages can load the dev server's scripts.
  allowedDevOrigins: ["**.airoapp.ai"],
  redirects: () =>
    // Browsers request Arabic addresses percent-encoded, so that is the form to match.
    OLD_SITE_PATHS.map(([from, to]) => ({ source: encodeURI(from), destination: to, permanent: true })),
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
