import type { Metadata } from "next";
import Image from "next/image";
import { Cta } from "@/components/home";
import { Marquee, Statement } from "@/components/page";
import { Button, Reveal, SpecRow } from "@/components/ui";
import { getContent } from "@/content";
import { ui } from "@/content/ui";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang, "/about", ui(lang).meta.pages.about);
}

const aboutImages = ["/images/svc-irrigation.webp", "/images/svc-contracting.webp", "/images/svc-transplant.webp"];

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  const { team, clients } = getContent(lang);
  const t = ui(lang);
  const a = t.about;
  return (
    <>
      <section className="on-dark relative isolate h-[100svh] max-h-[56.25rem] min-h-[36rem] overflow-hidden bg-forest-950 text-white">
        <Image src="/images/cta-bg.webp" alt={a.heroAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_20_13/0.55),rgb(4_20_13/0.35)_40%,rgb(4_20_13/0.85))]" />
        <div className="container-site flex h-full flex-col justify-end gap-8 pb-12 md:pb-16">
          <h1 className="t-display intro max-w-[9em]" style={{ ["--intro-delay" as string]: "150ms" }}>
            {a.heroTitle}
          </h1>
          <p className="intro max-w-[34rem] text-white/90" style={{ ["--intro-delay" as string]: "350ms" }}>
            {a.heroLead}
          </p>
        </div>
      </section>

      <Statement label={a.whoLabel}>{a.who}</Statement>

      <div className="container-site grid gap-4 sm:grid-cols-3">
        {aboutImages.map((src, i) => (
          <Reveal key={src} delay={i * 100} className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sage-200">
            <Image src={src} alt={a.images[i]} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
          </Reveal>
        ))}
      </div>

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 md:grid-cols-3 md:gap-8">
          {a.pillars.map((b, i) => (
            <Reveal key={b.t} delay={i * 100} className="rule border-t pt-6">
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-forest-900">{b.t}</h2>
              <p className="mt-4 max-w-[36ch] leading-relaxed text-sage-700">{b.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Marquee text={a.marquee} />

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-8">
          <Reveal as="h2" className="t-h2 max-w-[7em] text-forest-900">
            {a.farmsTitle}
          </Reveal>
          <Reveal delay={120}>
            <p className="t-h5 max-w-[22em] font-medium text-forest-900">{a.farmsLead}</p>
            <dl className="mt-12 grid gap-8 sm:grid-cols-3">
              {t.facilities.map((f) => (
                <div key={f.name} className="space-y-4">
                  <p className="text-lg font-semibold text-forest-900">{f.name}</p>
                  <SpecRow label={t.common.facility} value={f.kind} />
                  <SpecRow label={t.common.landArea} value={f.area} />
                  <SpecRow label={t.common.use} value={f.use} />
                </div>
              ))}
            </dl>
            <Button href="/supply" variant="dark" className="mt-12">
              {t.home.farmsSupply}
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="on-dark bg-forest-950 py-20 text-white md:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-8">
          <div>
            <Reveal as="h2" className="t-h2 max-w-[8em] text-lime">
              {a.boardTitle}
            </Reveal>
            <Reveal as="figure" delay={120} className="mt-12 max-w-[30rem]">
              <blockquote className="text-2xl leading-snug font-medium tracking-[-0.02em]">
                {lang === "ar" ? `«${a.quote}»` : `“${a.quote}”`}
              </blockquote>
              <figcaption className="mt-5 text-sm text-sage-300">{a.quoteBy}</figcaption>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-10">
              {team.map((m) => (
                <li key={m.photo}>
                  <Image src={m.photo} alt={`${m.title} ${m.name}`} width={400} height={400} sizes="160px" className="aspect-square w-full max-w-[10rem] rounded-full bg-forest-800 object-cover" />
                  <p className="mt-5 text-lg leading-snug font-semibold">
                    <span className="font-normal text-sage-300">{m.title} </span>
                    {m.name}
                  </p>
                  <p className="t-label mt-2 text-sage-300">{m.role}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-site">
          <Reveal as="h2" className="t-h2 mx-auto max-w-[10em] text-center text-forest-900">
            {a.clientsTitle}
          </Reveal>
          <Reveal as="div" delay={120}>
            <ul className="mt-12 grid grid-cols-2 gap-px md:mt-16 overflow-hidden rounded-sm bg-sage-200 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {clients.map((c) => (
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
            <p className="mx-auto mt-8 max-w-[52rem] text-center text-sm leading-relaxed text-sage-700">{a.also(a.moreClients)}</p>
          </Reveal>
        </div>
      </section>

      <Cta lang={lang} />
    </>
  );
}
