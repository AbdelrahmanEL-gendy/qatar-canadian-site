import type { MetadataRoute } from "next";
import { allProjects, services } from "@/content/site";
import { locales } from "@/lib/i18n";
import { absolute } from "@/lib/seo";


/** Every page in both languages, each entry carrying its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/projects", priority: 0.9 },
    { path: "/about", priority: 0.7 },
    { path: "/supply", priority: 0.8 },
    { path: "/gallery", priority: 0.6 },
    { path: "/contact", priority: 0.8 },
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    ...allProjects.map((p) => ({ path: `/projects/${p.slug}`, priority: 0.7 })),
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];
  const lastModified = new Date("2026-12-08");
  return paths.flatMap(({ path, priority }) =>
    locales.map((lang) => ({
      url: absolute(lang, path),
      lastModified,
      priority,
      alternates: { languages: { ...Object.fromEntries(locales.map((l) => [l, absolute(l, path)])), "x-default": absolute("en", path) } },
    })),
  );
}
