/* One entry point for language-dependent content: getContent(lang) returns the English or Arabic set. */
import type { Locale } from "@/lib/i18n";
import { clientLogos, type ClientLogo } from "./clients";
import { clientNamesAr } from "./clients.ar";
import { gallery as galleryEn, type GalleryPhoto } from "./gallery";
import { galleryAltAr } from "./gallery.ar";
import { projectRecord, type RecordRow } from "./record";
import { recordAr } from "./record.ar";
import * as en from "./site";
import * as ar from "./site.ar";

const galleryAr: GalleryPhoto[] = galleryEn.map((p) => ({ ...p, alt: galleryAltAr[p.src] ?? p.alt }));
// Year ranges use a plain hyphen in Arabic (no en dashes in the Arabic copy).
const recordArRows: RecordRow[] = projectRecord.map((r) => ({ ...r, ...recordAr[r.n], year: r.year.replace("–", "-") }));
const clientsAr: ClientLogo[] = clientLogos.map((c) => ({ ...c, name: clientNamesAr[c.slug] ?? c.name }));

function build(lang: Locale) {
  const s = lang === "ar" ? ar : en;
  const gallery = lang === "ar" ? galleryAr : galleryEn;
  return {
    company: s.company,
    team: s.team,
    departments: s.departments,
    services: s.services,
    featuredProjects: s.featuredProjects,
    moreProjects: s.moreProjects,
    allProjects: s.allProjects,
    programmes: s.programmes,
    whyRows: s.whyRows,
    faqs: s.faqs,
    farms: s.farms,
    nav: s.nav,
    /** The form always submits the English value; the label is shown in the page language. */
    enquiryTypes: en.enquiryTypes.map((value, i) => ({ value, label: s.enquiryTypes[i] ?? value })),
    record: lang === "ar" ? recordArRows : projectRecord,
    clients: lang === "ar" ? clientsAr : clientLogos,
    gallery,
    galleryFor: (src: string) => gallery.find((p) => p.src === src),
    projectPhotos: (slug: string) => gallery.filter((p) => p.project === slug),
  };
}

const cache = { en: build("en"), ar: build("ar") };
export type Content = ReturnType<typeof build>;

export function getContent(lang: string): Content {
  return lang === "ar" ? cache.ar : cache.en;
}
