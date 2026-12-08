import type { NextConfig } from "next";

// Set only by the GitHub Pages workflow (.github/workflows/pages.yml): builds a static
// preview under https://<user>.github.io/<repo>/. Locally and on a real host it is unset.
const pagesBase = process.env.PAGES_BASE_PATH;
const staticPreview = pagesBase !== undefined;

// Security headers for the real host (a static export cannot send headers; GitHub Pages sets its own).
// The site loads nothing from other origins (fonts are self-hosted, no analytics or embeds),
// so everything is locked to 'self'. Next's inline bootstrap scripts need 'unsafe-inline';
// dev also needs 'unsafe-eval' for fast refresh.
const isDev = process.env.NODE_ENV === "development";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");
const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(!staticPreview && {
    async headers() {
      return [{ source: "/(.*)", headers: securityHeaders }];
    },
  }),
  ...(staticPreview && {
    output: "export",
    basePath: pagesBase,
    trailingSlash: true,
    env: { NEXT_PUBLIC_BASE_PATH: pagesBase, NEXT_PUBLIC_STATIC_PREVIEW: "1" },
  }),
  experimental: { globalNotFound: true },
  cacheComponents: !staticPreview, // not supported with output: "export"
  partialPrefetching: !staticPreview,
  images: staticPreview
    ? { loader: "custom", loaderFile: "./src/lib/static-image-loader.ts" }
    : { qualities: [75, 85], formats: ["image/avif", "image/webp"] },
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
