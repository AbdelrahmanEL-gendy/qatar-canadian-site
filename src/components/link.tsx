"use client";

import NextLink from "next/link";
import { useParams } from "next/navigation";
import type { ComponentProps } from "react";
import { localeHref } from "@/lib/i18n";
import { ui } from "@/content/ui";

/** next/link that keeps the visitor in their language: "/about" becomes "/ar/about" on Arabic pages. */
export default function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const lang = useLang();
  return <NextLink href={typeof href === "string" ? localeHref(lang, href) : href} {...rest} />;
}

export function useLang() {
  const params = useParams<{ lang?: string }>();
  return params?.lang === "ar" ? "ar" : "en";
}

export function useT() {
  return ui(useLang());
}
