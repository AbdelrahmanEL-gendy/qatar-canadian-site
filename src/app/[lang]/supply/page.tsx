import type { Metadata } from "next";
import Image from "next/image";
import { PhotoGallery } from "@/components/gallery";
import { Cta } from "@/components/home";
import type { GalleryPhoto } from "@/content/gallery";
import { PageIntro, Statement } from "@/components/page";
import { Reveal, SpecRow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Farms & supply",
  description:
    "Seashore Paspalum carpet grass, trees, palms, shrubs and indoor plants grown on Qatar Canadian's own farms at Al-Khor, Umm Birka and Abu Samra.",
};

// Nursery photos supplied by the company (Dec 2026) for the tree export line.
const exportTrees: GalleryPhoto[] = [
  { src: "/gallery/tree-export/03.webp", w: 1080, h: 1920, alt: "Trees with wrapped trunks and sealed root balls, ready for transport", kind: "site photo", project: "tree-export" },
  { src: "/gallery/tree-export/01.webp", w: 720, h: 1600, alt: "A row of mature bagged trees staked along a nursery lane", kind: "site photo", project: "tree-export" },
  { src: "/gallery/tree-export/02.webp", w: 720, h: 1600, alt: "A nursery worker beside a multi-stem tree in a grow bag, for scale", kind: "site photo", project: "tree-export" },
  { src: "/gallery/tree-export/05.webp", w: 1395, h: 2000, alt: "Canopy of a mature ficus tree grown in the nursery", kind: "site photo", project: "tree-export" },
  { src: "/gallery/tree-export/04.webp", w: 720, h: 1600, alt: "A specimen tree in a grow bag with a nursery worker for scale", kind: "site photo", project: "tree-export" },
];

const products = [
  { t: "Carpet grass", d: "Certified Seashore Paspalum carpet grass and sprigs. We are a market leader in Qatar for Paspalum production." },
  { t: "Plants, trees and palms", d: "Palm trees, cactus, seasonal flowers, shrubs, fruit trees and indoor plants, from hundreds of indoor and outdoor species." },
  { t: "Hardscape accessories", d: "Granite benches, fountains, stamped concrete, flower pots, fibre lighting and stone." },
  { t: "Fertilisers", d: "Peat moss, organic compost and coco peat." },
  { t: "Lawn mowers and tractors", d: "Machinery for turf and grounds maintenance." },
];

export default function SupplyPage() {
  return (
    <>
      <PageIntro
        title="Grown on our own farms"
        lead="Since 2003 our farms and nurseries have supplied our own projects and other contractors across Qatar."
      />
      <section className="container-site grid gap-4 md:grid-cols-[3fr_2fr]">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sage-200 md:aspect-auto md:min-h-[34rem]">
          <Image src="/images/farm-grass.webp" alt="A rolled slab of Paspalum carpet grass" fill priority sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={120} className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sage-200 md:aspect-auto">
          <Image src="/images/farm-alkhor.webp" alt="Striped Paspalum field at the Al-Khor farm" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </Reveal>
      </section>

      <Statement label="Capacity">
        250,000 m² of farms and nurseries, growing up to 1,000,000 m² of Seashore Paspalum carpet grass a year.
      </Statement>

      <section className="pb-20 md:pb-28">
        <div className="container-site grid gap-10 md:grid-cols-3 md:gap-8">
          {[
            { name: "Al-Khor", kind: "Farm and nursery", area: "150,000 m²", use: "Carpet grass 140,000 m², nursery 10,000 m²" },
            { name: "Umm Birka", kind: "Farm", area: "80,000 m²", use: "Carpet grass" },
            { name: "Abu Samra", kind: "Nursery", area: "20,000 m²", use: "Selected indoor and outdoor plant species" },
          ].map((f, i) => (
            <Reveal key={f.name} delay={i * 100} className="rounded-sm bg-white p-6">
              <h2 className="t-h5 text-forest-900">{f.name}</h2>
              <dl className="mt-8 space-y-5">
                <SpecRow label="Facility" value={f.kind} />
                <SpecRow label="Land area" value={f.area} />
                <SpecRow label="Use" value={f.use} />
              </dl>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="on-dark bg-forest-950 py-20 text-white md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-8">
          <Reveal as="h2" className="t-h2 max-w-[6em] text-lime">
            What we supply
          </Reveal>
          <ol>
            {products.map((p, i) => (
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
              Trees for export
            </Reveal>
            <Reveal delay={120} className="max-w-[30rem] text-[1.0625rem] leading-relaxed text-sage-700">
              Specimen trees are grown on in bags at the nursery, then their trunks are wrapped and root balls sealed for the journey.
            </Reveal>
          </div>
          <Reveal delay={160} className="mt-12">
            <PhotoGallery photos={exportTrees} groups={[{ slug: "tree-export", name: "Tree export" }]} showFilters={false} showProjectLinks={false} />
          </Reveal>
        </div>
      </section>

      <Cta />
    </>
  );
}
