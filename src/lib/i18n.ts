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

/** The same page in the other language, from a pathname as usePathname() returns it. */
export function switchLocalePath(pathname: string, to: Locale) {
  const bare = pathname === "/ar" ? "/" : pathname.startsWith("/ar/") ? pathname.slice(3) : pathname;
  return localeHref(to, bare);
}
