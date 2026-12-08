import type { Metadata } from "next";
import { getContent } from "@/content";
import { ui } from "@/content/ui";
import { localeHref, locales } from "./i18n";

/** The company's own domain. The GitHub Pages preview is noindex, so canonicals always point here. */
export const SITE_URL = "https://www.qatarcanadian.com";
const preview = !!process.env.NEXT_PUBLIC_STATIC_PREVIEW;
const OG_IMAGE = { url: "/og/qatar-canadian.jpg", width: 1200, height: 630 };

export const absolute = (lang: string, path: string) => `${SITE_URL}${localeHref(lang, path)}`;

/**
 * The whole metadata block for one page, built in one place so no route inherits the layout's
 * og:url, canonical or hreflang by accident (Next merges metadata shallowly per key).
 */
export function pageMeta(
  lang: string,
  path: string,
  { title, description, absoluteTitle = false, image }: { title: string; description: string; absoluteTitle?: boolean; image?: { url: string; width: number; height: number; alt?: string } },
): Metadata {
  const t = ui(lang).meta;
  const url = absolute(lang, path);
  const languages = Object.fromEntries(locales.map((l) => [l, absolute(l, path)]));
  const img = { ...(image ?? OG_IMAGE), alt: image?.alt ?? t.siteName };
  const fullTitle = absoluteTitle ? title : t.titleTemplate.replace("%s", title);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: { ...languages, "x-default": absolute("en", path) } },
    openGraph: {
      type: "website",
      url,
      siteName: t.siteName,
      title: fullTitle,
      description,
      locale: t.ogLocale,
      alternateLocale: lang === "ar" ? ["en_QA"] : ["ar_QA"],
      images: [img],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [img.url] },
    ...(preview && { robots: { index: false, follow: false } }),
  };
}

/** schema.org JSON-LD for the company, printed once per page from the layout. */
export function organizationLd(lang: string) {
  const { company, services } = getContent(lang);
  const other = getContent(lang === "ar" ? "en" : "ar").company;
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "GeneralContractor"],
    "@id": `${SITE_URL}/#organization`,
    name: company.name,
    alternateName: [other.name, "Qatar Canadian", "QCC"],
    url: absolute(lang, "/"),
    logo: `${SITE_URL}/brand/qcc-logo.png`,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    telephone: company.phone.replace(/\s/g, ""),
    foundingDate: String(company.founded),
    slogan: company.tagline,
    inLanguage: lang,
    address: { "@type": "PostalAddress", addressLocality: lang === "ar" ? "الدوحة" : "Doha", addressCountry: "QA" },
    areaServed: { "@type": "Country", name: lang === "ar" ? "قطر" : "Qatar" },
    knowsAbout: services.map((s) => s.title),
  };
}

export function breadcrumbLd(lang: string, trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absolute(lang, c.path) })),
  };
}

/** Serialise JSON-LD for a <script> tag; escaping "<" stops any content from closing the tag. */
export const ldJson = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

/**
 * Fit long body copy into a meta description (about 160 characters, where search results
 * truncate). Cuts at the last clause break that keeps most of the sentence, else at a word.
 */
export function metaDescription(text: string, max = 158): string {
  if (text.length <= max) return text;
  const head = text.slice(0, max);
  const clause = Math.max(head.lastIndexOf(", "), head.lastIndexOf("، "));
  if (clause > max * 0.6) return `${head.slice(0, clause)}.`;
  return `${head.slice(0, head.lastIndexOf(" "))}…`;
}
