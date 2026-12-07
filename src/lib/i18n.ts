export const locales = ["en"] as const; // "ar" joins in the Arabic phase
export type Locale = (typeof locales)[number];

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** English is unprefixed; every other locale is prefixed. */
export function localeHref(lang: string, path: string) {
  if (lang === "en") return path;
  return `/${lang}${path === "/" ? "" : path}`;
}
