import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/client";
import { nav } from "@/content/site";
import { hasLocale, locales } from "@/lib/i18n";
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

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL("https://www.qatarcanadian.com"),
  title: {
    default: "Qatar Canadian Co. | Landscape engineering and contracting in Qatar",
    template: "%s | Qatar Canadian Co.",
  },
  description:
    "Landscape design, contracting, irrigation and maintenance in Qatar since 2003, backed by 250,000 m² of our own farms and nurseries.",
  // The GitHub Pages preview must not be indexed ahead of the real domain.
  ...(process.env.NEXT_PUBLIC_STATIC_PREVIEW && { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = {
  themeColor: "#0b2117",
};

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} dir="ltr" suppressHydrationWarning className={`${archivo.variable} ${plexMono.variable}`}>
      <body className="min-h-dvh">
        <script
          // Hide reveal targets only when JS is running; the html element tolerates this class.
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js-reveal')" }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xs focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
        >
          Skip to content
        </a>
        <Header nav={nav} cta={{ label: "Get in touch", href: "/contact" }} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
