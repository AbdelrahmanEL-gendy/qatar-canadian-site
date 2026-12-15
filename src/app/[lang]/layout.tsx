import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/client";
import { getContent } from "@/content";
import { ui } from "@/content/ui";
import { dirOf, hasLocale, locales } from "@/lib/i18n";
import { SITE_URL, ldJson, organizationLd } from "@/lib/seo";
import "../globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

// Arabic face for /ar: IBM Plex Sans Arabic pairs with the Plex Mono labels and stays legible at small sizes.
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const t = ui(lang).meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.defaultTitle, template: t.titleTemplate },
    description: t.description,
    applicationName: t.siteName,
    formatDetection: { telephone: false, email: false, address: false },
    // The GitHub Pages preview must not be indexed ahead of the real domain.
    ...(process.env.NEXT_PUBLIC_STATIC_PREVIEW && { robots: { index: false, follow: false } }),
  };
}

export const viewport: Viewport = {
  themeColor: "#0b2117",
};

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = ui(lang);
  const { nav } = getContent(lang);

  return (
    <html
      lang={lang}
      dir={dirOf(lang)}
      suppressHydrationWarning
      className={`${archivo.variable} ${plexMono.variable} ${lang === "ar" ? plexArabic.variable : ""}`}
    >
      <body className="min-h-dvh">
        <script
          // Hide reveal targets only when JS is running; the html element tolerates this class.
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js-reveal')" }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(organizationLd(lang))} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[60] focus:rounded-xs focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
        >
          {t.common.skip}
        </a>
        <Header nav={nav} cta={{ label: t.common.getInTouch, href: "/contact" }} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
      </body>
      {/* GA4 runs on the real domain only, never on the GitHub Pages preview. */}
      {GA_ID && !process.env.NEXT_PUBLIC_STATIC_PREVIEW && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
