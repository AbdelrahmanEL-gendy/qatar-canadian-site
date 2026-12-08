import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import NextLink from "next/link";
import { NotFoundBlock } from "@/components/not-found";
import { Logo } from "@/components/ui";
import "./globals.css";

// Any URL that matches no route at all. The language is unknown here, so the page speaks both.
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600"], variable: "--font-arabic", display: "swap", preload: false });

export const metadata: Metadata = {
  title: "Page not found | الصفحة غير موجودة | Qatar Canadian Co.",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable} ${plexArabic.variable}`}>
      <body className="min-h-dvh">
        <main className="flex min-h-dvh flex-col">
          <header className="container-site pt-8">
            <NextLink href="/" aria-label="Qatar Canadian Co., home" className="inline-block">
              <Logo />
            </NextLink>
          </header>
          <div className="container-site grid flex-1 content-center gap-16 py-20 md:grid-cols-2 md:gap-8">
            <NotFoundBlock lang="en" />
            <div className="rule border-t pt-16 md:border-t-0 md:border-s md:pt-0">
              <NotFoundBlock lang="ar" heading="h2" />
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
