"use client";

import { useEffect, useRef } from "react";

type Format = "standard" | "compact";

// Western digits in both languages (as Qatari sites use them); Arabic spells the compact unit ("1 مليون").
const make = (locale: string): Record<Format, Intl.NumberFormat> => ({
  standard: new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }),
  compact: new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }),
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
    const fmt = formatters[format];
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
          el.textContent = fmt.format(t === 1 ? value : Math.round(value * eased)) + suffix;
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
  }, [value, format, suffix, duration, formatters]);

  return (
    <>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden="true">
        {final}
      </span>
    </>
  );
}
