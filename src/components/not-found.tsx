import NextLink from "next/link";
import { ui } from "@/content/ui";
import { localeHref } from "@/lib/i18n";
import { RollLabel } from "./ui";

/** 404 message in one language. Links are built here (not by the locale Link) so the bilingual global page can use it too. */
export function NotFoundBlock({ lang, heading = "h1" }: { lang: string; heading?: "h1" | "h2" }) {
  const t = ui(lang).notFound;
  const H = heading;
  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="text-center">
      <p className="t-label text-sage-600">{t.label}</p>
      <H className="t-h2 mx-auto mt-4 max-w-[10em] text-forest-900">{t.title}</H>
      <p className="mx-auto mt-5 max-w-[40ch] text-sage-700">{t.text}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <NextLink href={localeHref(lang, "/")} className="btn btn-lime">
          <RollLabel>{t.home}</RollLabel>
        </NextLink>
        <NextLink href={localeHref(lang, "/projects")} className="btn btn-dark">
          <RollLabel>{t.projects}</RollLabel>
        </NextLink>
      </div>
    </div>
  );
}
