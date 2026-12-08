import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";


export default function robots(): MetadataRoute.Robots {
  // The GitHub Pages preview stays out of search results until the site moves to the company domain.
  if (process.env.NEXT_PUBLIC_STATIC_PREVIEW) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
