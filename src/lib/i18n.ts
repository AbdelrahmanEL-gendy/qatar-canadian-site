export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const dirOf = (lang: string) => (lang === "ar" ? "rtl" : "ltr");

/** English is unprefixed; every other locale is prefixed. Leaves tel:, mailto:, # and absolute URLs alone. */
export function localeHref(lang: string, path: string) {
  if (!path.startsWith("/")) return path;
  if (lang === "en") return path;
  return `/${lang}${path === "/" ? "" : path}`;
}

/**
 * The public path for a pathname as usePathname() returns it. The static export prerenders
 * English under its internal /en segment and adds trailing slashes, so drop both:
 * "/en/about/" and "/about" both become "/about"; "/ar/" becomes "/ar".
 */
export function publicPath(pathname: string) {
  let p = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (p === "/en") p = "/";
  else if (p.startsWith("/en/")) p = p.slice(3);
  return p || "/";
}

/** The same page in the other language. */
export function switchLocalePath(pathname: string, to: Locale) {
  const p = publicPath(pathname);
  const bare = p === "/ar" ? "/" : p.startsWith("/ar/") ? p.slice(3) : p;
  const href = localeHref(to, bare);
  // The static export serves pages as folders: link the trailing-slash form so no redirect is needed.
  return process.env.NEXT_PUBLIC_STATIC_PREVIEW && href !== "/" ? `${href}/` : href;
}
