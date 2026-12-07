import type { Metadata } from "next";
import Image from "next/image";
import { Cta } from "@/components/home";
import { clientLogos } from "@/content/clients";
import { Marquee, Statement } from "@/components/page";
import { Button, Reveal, SpecRow } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Qatar Canadian Co. has delivered landscape engineering in Qatar since 2003, with its own farms and nurseries at Al-Khor, Umm Birka and Abu Samra.",
};

const board = [
  { name: "Dr. Hosny A. Mohammed", role: "Chairman" },
  { name: "Eng. Hazem Elgendy", role: "Chief Executive Officer" },
  { name: "Mr. Abdullah Ghanem Al-Muhannadi", role: "Board member" },
  { name: "Dr. Ahmed Farid", role: "Board member" },
  { name: "Mr. Mahmoud Elgendy", role: "Board member" },
];

const facilities = [
  { name: "Al-Khor", kind: "Farm and nursery", area: "150,000 m²", use: "Carpet grass 140,000 m², nursery 10,000 m²" },
  { name: "Umm Birka", kind: "Farm", area: "80,000 m²", use: "Carpet grass" },
  { name: "Abu Samra", kind: "Nursery", area: "20,000 m²", use: "Selected indoor and outdoor plant species" },
];

// Clients named in the portfolio's project record that have no logo on its client wall.
const moreClients = ["Siraj (QP and QEWC)", "Al Wakrah Municipality", "Al-Khor Municipality", "Estithmar Ventures", "PowerChina", "private engineering offices"];

export default function AboutPage() {
  return (
    <>
      <section className="on-dark relative isolate h-[100svh] max-h-[56.25rem] min-h-[36rem] overflow-hidden bg-forest-950 text-white">
        <Image src="/images/cta-bg.webp" alt="Aerial of the Qatar Racing & Equestrian Club landscape over Doha" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_20_13/0.55),rgb(4_20_13/0.35)_40%,rgb(4_20_13/0.85))]" />
        <div className="container-site flex h-full flex-col justify-end gap-8 pb-12 md:pb-16">
          <h1 className="t-display intro max-w-[9em]" style={{ ["--intro-delay" as string]: "150ms" }}>
            Rooted in Qatar since 2003
          </h1>
          <p className="intro max-w-[34rem] text-white/90" style={{ ["--intro-delay" as string]: "350ms" }}>
            Qatar Canadian Co. was established to provide total landscape technology: engineering, its own nurseries and carpet grass, and the maintenance that lets a landscape endure Qatar&rsquo;s climate.
          </p>
        </div>
      </section>

      <Statement label="Who we are">
        A Doha landscape engineering company with its own farms, and the first in Qatar to introduce green landscape aligned with GORD-GSAS design criteria.
      </Statement>

      <div className="container-site grid gap-4 sm:grid-cols-3">
        {[
          { src: "/images/svc-irrigation.webp", alt: "Drip-irrigated shrubs at Al Kharsaah" },
          { src: "/images/svc-contracting.webp", alt: "QREC racecourse and club park from the air" },
          { src: "/images/svc-transplant.webp", alt: "Qatar Canadian team with a tree prepared for transplanting" },
        ].map((img, i) => (
          <Reveal key={img.src} delay={i * 100} className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sage-200">
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
          </Reveal>
        ))}
      </div>

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 md:grid-cols-3 md:gap-8">
          {[
            { t: "Vision", d: "To develop and cascade our landscape technology and to be the leader in the industry." },
            { t: "Objective", d: "Deliver the ultimate green landscape and ensure its endurance, to enhance and secure a clean environment for the next generations." },
            { t: "Goal", d: "To be one of the region's top nursery and farm investors, supplying the best trees, carpet grass and plants in support of Qatar National Vision 2030." },
          ].map((b, i) => (
            <Reveal key={b.t} delay={i * 100} className="rule border-t pt-6">
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-forest-900">{b.t}</h2>
              <p className="mt-4 max-w-[36ch] leading-relaxed text-sage-700">{b.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Marquee text="Since 2003" />

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-8">
          <Reveal as="h2" className="t-h2 max-w-[7em] text-forest-900">
            Our farms and nurseries
          </Reveal>
          <Reveal delay={120}>
            <p className="t-h5 max-w-[22em] font-medium text-forest-900">
              250,000 m² across three sites, with capacity for 1,000,000 m² of Paspalum carpet grass a year.
            </p>
            <dl className="mt-12 grid gap-8 sm:grid-cols-3">
              {facilities.map((f) => (
                <div key={f.name} className="space-y-4">
                  <p className="text-xl font-semibold text-forest-900">{f.name}</p>
                  <SpecRow label="Facility" value={f.kind} />
                  <SpecRow label="Land area" value={f.area} />
                  <SpecRow label="Use" value={f.use} />
                </div>
              ))}
            </dl>
            <Button href="/supply" variant="dark" className="mt-12">
              Farms &amp; supply
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="on-dark bg-forest-950 py-20 text-white md:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-8">
          <div>
            <Reveal as="h2" className="t-h2 max-w-[8em] text-lime">
              Board of directors
            </Reveal>
            <Reveal as="figure" delay={120} className="mt-12 max-w-[30rem]">
              <blockquote className="text-xl leading-snug font-medium">
                &ldquo;We design, supply, build and maintain to ensure that green technology shall exist and endure.&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm text-sage-300">Dr. Hosny A. Mohammed, Chairman</figcaption>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <ul>
              {board.map((m) => (
                <li key={m.name} className="rule-dark flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b py-5">
                  <span className="text-xl font-semibold">{m.name}</span>
                  <span className="t-label text-sage-300">{m.role}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-site">
          <Reveal as="h2" className="t-h2 mx-auto max-w-[10em] text-center text-forest-900">
            Clients and partners
          </Reveal>
          <Reveal as="div" delay={120}>
            <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-sage-200 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {clientLogos.map((c) => (
                <li key={c.slug} className="grid min-h-32 place-items-center bg-white px-5 py-7">
                  <Image
                    src={`/clients/${c.slug}.png`}
                    alt={c.name}
                    title={c.name}
                    width={c.w * 3}
                    height={c.h * 3}
                    sizes="200px"
                    style={{ ["--w" as string]: `${c.w}px` }}
                    className="h-auto w-[calc(var(--w)*1.15)] max-w-full"
                  />
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 max-w-[52rem] text-center text-sm leading-relaxed text-sage-700">
              Also {moreClients.slice(0, -1).join(", ")} and {moreClients.at(-1)}.
            </p>
          </Reveal>
        </div>
      </section>

      <Cta />
    </>
  );
}
