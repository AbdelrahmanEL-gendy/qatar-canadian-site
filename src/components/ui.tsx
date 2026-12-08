import Image from "next/image";
import Link from "./link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "lime" | "white" | "dark" | "mist";

/** Greengrow-style button: the label is doubled and rolls up on hover. */
export function Button({
  href,
  children,
  variant = "lime",
  size = "md",
  className = "",
  ...rest
}: {
  href: string;
  children: string;
  variant?: Variant;
  size?: "sm" | "md";
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "children">) {
  return (
    <Link
      href={href}
      className={`btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`}
      {...rest}
    >
      <RollLabel>{children}</RollLabel>
    </Link>
  );
}

export function RollLabel({ children }: { children: string }) {
  return (
    <span className="btn-roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

export { Reveal } from "./reveal";

/**
 * Horizontal lockup of the company's own logo: the maroon ring and maple leaf
 * cut from the original artwork (public/brand/qcc-mark.png), with the name and
 * the "Green Environment" line set in type so they stay legible at header size.
 * The full stacked original is public/brand/qcc-logo.png.
 */
export function Logo({
  tone = "dark",
  className = "",
  priority = false,
  lang = "en",
}: {
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
  lang?: string;
}) {
  const dark = tone === "dark";
  if (lang === "ar") {
    // Arabic lockup: the same ring-and-leaf mark at the start (right), the company name in
    // brand maroon over the "Green Environment" line in brand green. Arabic is never tracked,
    // so the two lines stack at their natural widths, aligned to the mark.
    return (
      <span
        dir="rtl"
        lang="ar"
        style={{ fontFamily: "var(--font-arabic), var(--font-archivo), sans-serif" }}
        className={`inline-flex items-center text-[0.875rem] min-[380px]:text-base sm:text-[1.25rem] ${className}`}
      >
        <Image src="/brand/qcc-mark.png" alt="" width={836} height={492} className="h-[2.05em] w-auto shrink-0" priority={priority} />
        <span className="ms-[0.5em] flex flex-col whitespace-nowrap">
          <span className={`text-[1.1em] leading-[1.2] font-bold ${dark ? "text-brand-maroon" : "text-white"}`}>الشركة القطرية الكندية</span>
          <span className={`text-[0.74em] leading-[1.25] font-semibold ${dark ? "text-brand-green" : "text-lime"}`}>بيئة خضراء</span>
        </span>
      </span>
    );
  }
  // Sized in em so the lockup scales as one piece. The two lines span exactly the ring's
  // height (the leaf tip rises above it): cap top of the name on the ring's top edge,
  // baseline of the tagline on its bottom edge. The tagline is tracked to the name's width.
  return (
    <span dir="ltr" style={{ fontFamily: "var(--font-archivo), ui-sans-serif, sans-serif" }} className={`inline-flex items-start text-[0.875rem] min-[380px]:text-base sm:text-[1.25rem] ${className}`}>
      <Image src="/brand/qcc-mark.png" alt="" width={836} height={492} className="h-[1.7em] w-auto shrink-0" priority={priority} />
      <span className="mt-[0.159em] ml-[0.6em] flex h-[1.527em] flex-col justify-between whitespace-nowrap">
        <span
          className={`text-[1em] leading-none font-extrabold tracking-[0.01em] uppercase [text-box:trim-both_cap_alphabetic] ${dark ? "text-brand-maroon" : "text-white"}`}
        >
          Qatar Canadian Co.
        </span>
        <span
          className={`-mr-[0.4em] text-[0.647em] leading-none font-bold tracking-[0.4em] uppercase [text-box:trim-both_cap_alphabetic] ${dark ? "text-brand-green" : "text-lime"}`}
        >
          Green Environment
        </span>
      </span>
    </span>
  );
}

type IconName = "leaf" | "compass" | "wrench" | "arrow-left" | "arrow-right" | "plus" | "phone" | "pause" | "play" | "menu" | "close" | "arrow-up-right" | "chevron-down" | "expand";

// Directional arrows mirror in right-to-left pages; play, plus, phone and the rest do not.
const mirrored: IconName[] = ["arrow-left", "arrow-right", "arrow-up-right"];

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: mirrored.includes(name) ? `${className} rtl:-scale-x-100` : className,
    "aria-hidden": true,
  };
  switch (name) {
    case "leaf":
      return (
        <svg {...common}>
          <path d="M5 19c0-8 5-13.5 14-14-.3 9-5.8 14.2-13.4 14.2" />
          <path d="M5.5 19.5 14 11" />
        </svg>
      );
    case "compass":
      return (
        <svg {...common}>
          <circle cx="12" cy="5" r="1.8" />
          <path d="m11 6.6-5.5 13M13 6.6l5.5 13M7.6 14.6h8.8" />
        </svg>
      );
    case "wrench":
      return (
        <svg {...common}>
          <path d="M14.7 6.3a4 4 0 0 0 5.2 5.2l-8.7 8.7a2 2 0 0 1-2.9-2.9l8.7-8.7a4 4 0 0 1-2.3-2.3Z" />
          <path d="m16.5 4 3.5 3.5" />
        </svg>
      );
    case "arrow-left":
      return (
        <svg {...common}>
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
      );
    case "arrow-right":
      return (
        <svg {...common}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "arrow-up-right":
      return (
        <svg {...common}>
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      );
    case "chevron-down":
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "expand":
      return (
        <svg {...common}>
          <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M5 4h3.5l1.5 4-2 1.3a10 10 0 0 0 6.7 6.7l1.3-2 4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" />
        </svg>
      );
    case "pause":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <rect x="6" y="5" width="4" height="14" rx="0.5" />
          <rect x="14" y="5" width="4" height="14" rx="0.5" />
        </svg>
      );
    case "play":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M7 5.5v13a.5.5 0 0 0 .77.42l10-6.5a.5.5 0 0 0 0-.84l-10-6.5A.5.5 0 0 0 7 5.5Z" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path d="M4 8h16M4 16h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
  }
}

/** Mono label + value row used on project cards and detail pages. */
export function SpecRow({ label, value, dark = false }: { label: string; value: ReactNode; dark?: boolean }) {
  return (
    <div className={`border-b pb-3 ${dark ? "rule-dark" : "rule"}`}>
      <dt className={`t-label ${dark ? "text-sage-300" : "text-sage-600"}`}>{label}</dt>
      <dd className="mt-1.5">{value}</dd>
    </div>
  );
}
