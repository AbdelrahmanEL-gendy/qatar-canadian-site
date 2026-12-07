import type { NextConfig } from "next";

// Set only by the GitHub Pages workflow (.github/workflows/pages.yml): builds a static
// preview under https://<user>.github.io/<repo>/. Locally and on a real host it is unset.
const pagesBase = process.env.PAGES_BASE_PATH;
const staticPreview = pagesBase !== undefined;

const nextConfig: NextConfig = {
  ...(staticPreview && {
    output: "export",
    basePath: pagesBase,
    trailingSlash: true,
    env: { NEXT_PUBLIC_BASE_PATH: pagesBase, NEXT_PUBLIC_STATIC_PREVIEW: "1" },
  }),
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
