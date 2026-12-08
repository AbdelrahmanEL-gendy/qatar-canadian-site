import type { Metadata } from "next";
import Image from "next/image";
import { PhotoGallery } from "@/components/gallery";
import { Cta } from "@/components/home";
import { PageIntro, Statement } from "@/components/page";
import { Reveal, SpecRow } from "@/components/ui";
import type { GalleryPhoto } from "@/content/gallery";
import { ui } from "@/content/ui";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/supply">): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang, "/supply", ui(lang).meta.pages.supply);
}

// Nursery photos supplied by the company (Dec 2026) for the tree export line; alt text is in ui.ts.
const exportTrees = [
  { src: "/gallery/tree-export/03.webp", w: 1080, h: 1920 },
  { src: "/gallery/tree-export/01.webp", w: 720, h: 1600 },
  { src: "/gallery/tree-export/02.webp", w: 720, h: 1600 },
  { src: "/gallery/tree-export/05.webp", w: 1395, h: 2000 },
  { src: "/gallery/tree-export/04.webp", w: 720, h: 1600 },
];

export default async function SupplyPage({ params }: PageProps<"/[lang]/supply">) {
  const { lang } = await params;
  const t = ui(lang);
  const s = t.supply;
  const photos: GalleryPhoto[] = exportTrees.map((p, i) => ({ ...p, alt: s.exportAlts[i], kind: "site photo", project: "tree-export" }));
  return (
    <>
      <PageIntro title={s.title} lead={s.lead} />
      <section className="container-site grid gap-4 md:grid-cols-[3fr_2fr]">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sage-200 md:aspect-auto md:min-h-[34rem]">
          <Image src="/images/farm-turf-rolls.webp" alt={s.imgGrass} fill priority sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={120} className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sage-200 md:aspect-auto">
          <Image src="/images/farm-alkhor.webp" alt={s.imgField} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </Reveal>
      </section>

      <Statement label={s.capacity}>{s.capacityText}</Statement>

      <section className="pb-20 md:pb-28">
        <div className="container-site grid gap-10 md:grid-cols-3 md:gap-8">
          {t.facilities.map((f, i) => (
            <Reveal key={f.name} delay={i * 100} className="rounded-sm bg-white p-6">
              <h2 className="t-h5 text-forest-900">{f.name}</h2>
              <dl className="mt-8 space-y-5">
                <SpecRow label={t.common.facility} value={f.kind} />
                <SpecRow label={t.common.landArea} value={f.area} />
                <SpecRow label={t.common.use} value={f.use} />
              </dl>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="on-dark bg-forest-950 py-20 text-white md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-8">
          <Reveal as="h2" className="t-h2 max-w-[6em] text-lime">
            {s.whatTitle}
          </Reveal>
          <ol>
            {s.products.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 60} className="rule-dark grid gap-3 border-b py-7 sm:grid-cols-[4.5rem_1fr]">
                <span className="font-mono text-sm text-sage-300 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em]">{p.t}</h3>
                  <p className="mt-2 max-w-[52ch] text-[0.9375rem] leading-relaxed text-mist">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-20 md:py-28" aria-labelledby="export">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-20">
            <Reveal as="h2" id="export" className="t-h2 max-w-[10em] text-forest-900">
              {s.exportTitle}
            </Reveal>
            <Reveal delay={120} className="max-w-[30rem] text-[1.0625rem] leading-relaxed text-sage-700">
              {s.exportText}
            </Reveal>
          </div>
          <Reveal delay={160} className="mt-12">
            <PhotoGallery photos={photos} groups={[{ slug: "tree-export", name: s.exportGroup }]} showFilters={false} showProjectLinks={false} />
          </Reveal>
        </div>
      </section>

      <Cta lang={lang} />
    </>
  );
}
