"use client";

import { useEffect, useRef } from "react";

type Format = "standard" | "compact" | "fraction";

// Western digits in both languages (as Qatari sites use them); Arabic spells the compact unit ("1 مليون").
const make = (locale: string): Record<Format, Intl.NumberFormat> => ({
  standard: new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }),
  compact: new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }),
  // Small whole numbers ("1" of "1 مليون م²") count in tenths so the count is visible, then land whole.
  fraction: new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }),
});
const byLang: Record<string, Record<Format, Intl.NumberFormat>> = { en: make("en-US"), ar: make("ar-QA-u-nu-latn") };

/**
 * Number that counts up from zero the first time it scrolls into view.
 * The server HTML carries the final value (and screen readers only ever read
 * that one); the animated digits are a separate aria-hidden span written via
 * the DOM, so React state never changes and hydration stays clean.
 */
export function CountUp({
  value,
  format = "standard",
  suffix = "",
  duration = 1800,
  lang = "en",
}: {
  value: number;
  format?: Format;
  suffix?: string;
  duration?: number;
  lang?: string;
}) {
  const formatters = byLang[lang] ?? byLang.en;
  const ref = useRef<HTMLSpanElement>(null);
  const final = formatters[format].format(value) + suffix;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    // Compact numbers count inside their final unit ("0.4M" → "1M", "0.4 مليون" → "1 مليون"),
    // so the unit word never switches mid-count (no "638K" or "893.1 ألف" frames).
    const fmt =
      format === "compact"
        ? (() => {
            const parts = formatters.compact.formatToParts(value);
            const unit = 10 ** (3 * Math.floor(Math.log10(Math.max(value, 1)) / 3));
            const num = new Intl.NumberFormat(lang === "ar" ? "ar-QA-u-nu-latn" : "en-US", { maximumFractionDigits: 1, minimumFractionDigits: 0 });
            const numeric = new Set(["integer", "group", "decimal", "fraction"]);
            const at = parts.findIndex((p) => numeric.has(p.type));
            const before = parts.slice(0, at).map((p) => p.value).join("");
            const after = parts.filter((p, i) => i > at && !numeric.has(p.type)).map((p) => p.value).join("");
            return { format: (n: number) => (n >= value ? formatters.compact.format(value) : `${before}${num.format(n / unit)}${after}`) };
          })()
        : format === "fraction"
          ? (() => {
              const tenths = new Intl.NumberFormat(lang === "ar" ? "ar-QA-u-nu-latn" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
              return { format: (n: number) => (n >= value ? formatters.fraction.format(value) : tenths.format(n)) };
            })()
          : formatters.standard;
    el.textContent = fmt.format(0) + suffix;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(2, -10 * t); // ease-out-expo
          const v = value * eased;
          el.textContent = fmt.format(t === 1 ? value : format === "fraction" ? Math.floor(v * 10) / 10 : Math.round(v)) + suffix;
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = fmt.format(value) + suffix;
    };
  }, [value, format, suffix, duration, formatters, lang]);

  return (
    <>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden="true">
        {final}
      </span>
    </>
  );
}
