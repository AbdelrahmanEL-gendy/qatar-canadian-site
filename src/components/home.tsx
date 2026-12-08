import Image from "next/image";
import { getContent } from "@/content";
import { ui } from "@/content/ui";
import { DotCarousel, EnquiryForm, HeroMedia, Slider } from "./client";
import { CountUp } from "./count-up";
import Link from "./link";
import { ProjectCard } from "./page";
import { Button, Icon, Reveal } from "./ui";

type L = { lang: string };

const reel = [
  { src: "/images/reel/qrec-oval-green.webp", position: "50% 46%", mobilePosition: "12% 50%" },
  { src: "/images/reel/al-maha-day.webp", position: "42% 62%" },
  { src: "/images/reel/al-sadd-pitch.webp", position: "62% 50%", mobilePosition: "30% 50%" },
  { src: "/images/reel/qrec-turf-green.webp", position: "45% 45%", mobilePosition: "78% 50%" },
  { src: "/images/reel/al-khor-park-green.webp", position: "45% 50%" },
  { src: "/images/reel/al-maha-night.webp", position: "58% 62%", mobilePosition: "46% 70%" },
];

/* 1. Hero: copy anchored bottom-start over the drifting aerial */
export function Hero({ lang }: L) {
  const t = ui(lang);
  return (
    <section className="on-dark relative isolate h-[100svh] max-h-[56.25rem] min-h-[40rem] overflow-hidden bg-forest-950 text-white">
      <HeroMedia
        slides={reel.map((r, i) => {
          const copy: { project: string; alt?: string } = t.home.reel[i];
          return { ...r, project: copy.project, alt: copy.alt ?? "" };
        })}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_20_13/0.38)_0%,rgb(4_20_13/0.2)_38%,rgb(4_20_13/0.86)_100%),linear-gradient(90deg,rgb(4_20_13/0.5)_0%,rgb(4_20_13/0)_70%)] rtl:bg-[linear-gradient(180deg,rgb(4_20_13/0.38)_0%,rgb(4_20_13/0.2)_38%,rgb(4_20_13/0.86)_100%),linear-gradient(270deg,rgb(4_20_13/0.5)_0%,rgb(4_20_13/0)_70%)]"
      />
      <div className="container-site relative flex h-full flex-col justify-end pt-[9.5rem] pb-12 md:pb-16">
        <h1 className="t-display intro max-w-[11.5em]" style={{ ["--intro-delay" as string]: "150ms" }}>
          {t.home.heroTitle}
        </h1>
        <p className="intro mt-6 max-w-[36rem] text-[1.0625rem] leading-snug text-white/90 md:mt-7 md:text-lg" style={{ ["--intro-delay" as string]: "380ms" }}>
          {t.home.heroLead}
        </p>
        <div className="intro mt-8 flex flex-wrap gap-3 md:mt-10" style={{ ["--intro-delay" as string]: "520ms" }}>
          <Button href="/contact">{t.common.requestQuote}</Button>
          <Button href="/services" variant="white">
            {t.home.ourServices}
          </Button>
        </div>
      </div>
    </section>
  );
}

/* 1a. Key figures, counted up on first view */
export function Stats({ lang }: L) {
  const t = ui(lang).home;
  const { record } = getContent(lang);
  // Arabic sets the million in the unit style ("1" + "مليون م²"): "1 مليون" at display size crowds the row.
  const million = lang === "ar" ? { value: 1, unit: `${t.million} ${t.m2}`, format: "fraction" as const } : { value: 1000000, unit: t.m2, format: "compact" as const };
  const items = [
    { value: 20, suffix: "+", unit: "", format: "standard" as const },
    { value: record.length, suffix: "", unit: "", format: "standard" as const },
    { value: 250000, suffix: "", unit: t.m2, format: "standard" as const },
    { suffix: "", ...million },
  ].map((s, i) => ({ ...s, label: t.stats[i] }));
  return (
    <section aria-labelledby="stats-title" className="pt-16 pb-14 md:pt-24 md:pb-20">
      <h2 id="stats-title" className="sr-only">
        {t.statsTitle}
      </h2>
      <Reveal as="div" className="container-site">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 xl:grid-cols-4 xl:gap-x-0">
          {items.map((s, i) => (
            // column-reverse keeps <dt> before <dd> in the DOM; justify-end pins the figures to the top so they share a line whatever the label length.
            <div key={s.label} className={`flex flex-col-reverse justify-end xl:px-8 rule ${i === 0 ? "xl:ps-0" : "xl:border-s"}`}>
              <dt className="mt-4 max-w-[17rem] text-[0.9375rem] leading-snug text-pretty text-sage-700">{s.label}</dt>
              <dd className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[clamp(2.25rem,1.2rem+2.9vw,3.75rem)] leading-[1] font-semibold text-forest-900">
                {/* The figure is a Latin island in Archivo in both languages, so it keeps its display tracking on Arabic pages. */}
                <span dir="ltr" className="font-[family-name:var(--font-archivo)] tracking-[-0.03em] tabular-nums">
                  <CountUp value={s.value} suffix={s.suffix} format={s.format} lang={lang} />
                </span>
                {s.unit && <span className="text-[0.36em] leading-[1.2] font-medium tracking-normal text-forest-700">{s.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

/* 1b. Client logo strip, from the portfolio's "Our Clients" wall */
export function ClientStrip({ lang }: L) {
  const { clients } = getContent(lang);
  const n = clients.length;
  return (
    <section aria-labelledby="clients-title" className="rule overflow-hidden border-y py-14 md:py-[4.5rem]">
      <div className="container-site">
        <h2 id="clients-title" className="t-label text-sage-600">
          {ui(lang).home.clientsTitle}
        </h2>
      </div>
      {/* The marquee runs left to right in both languages, so its track is pinned LTR. */}
      <div dir="ltr" className="mt-10 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] md:mt-12 motion-reduce:[mask-image:none]">
        <ul className="flex w-max animate-[marquee_80s_linear_infinite] items-center hover:[animation-play-state:paused] motion-reduce:mx-auto motion-reduce:w-full motion-reduce:max-w-[86.5rem] motion-reduce:px-5 motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-10">
          {[...clients, ...clients].map((c, i) => {
            const copy = i >= n;
            return (
              <li key={`${c.slug}-${i}`} aria-hidden={copy || undefined} className={`shrink-0 px-7 md:px-11 ${copy ? "motion-reduce:hidden" : ""}`}>
                <Image
                  src={`/clients/${c.slug}.png`}
                  alt={copy ? "" : c.name}
                  width={c.w * 3}
                  height={c.h * 3}
                  sizes={`(min-width: 768px) ${Math.round(c.w * 1.4)}px, ${c.w}px`}
                  style={{ ["--w" as string]: `${c.w}px` }}
                  className="h-auto w-[var(--w)] md:w-[calc(var(--w)*1.4)]"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* 2. About */
export function Team({ lang }: L) {
  const t = ui(lang).home;
  const { team, departments } = getContent(lang);
  return (
    <section className="py-24 md:py-[7.5rem]" aria-labelledby="team">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-20">
          <div>
            <Reveal as="p" className="t-label text-sage-600">
              {t.teamLabel}
            </Reveal>
            <Reveal as="h2" id="team" delay={80} className="t-h2 mt-5 max-w-[12em] text-forest-900">
              {t.teamTitle}
            </Reveal>
          </div>
          <Reveal delay={160} className="max-w-[30rem]">
            <p className="text-[1.0625rem] leading-relaxed text-sage-700">{t.teamText}</p>
            <Button href="/about" variant="dark" className="mt-8">
              {t.aboutCompany}
            </Button>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 md:mt-20 lg:grid-cols-4 lg:gap-8">
          {team.map((m, i) => (
            <Reveal as="li" key={m.photo} delay={i * 90} className="flex flex-col items-center text-center">
              <div className="relative aspect-square w-full max-w-[13.5rem] rounded-full bg-sage-200 p-[3px] ring-1 ring-forest-900/10">
                <Image src={m.photo} alt={`${m.title} ${m.name}`} width={328} height={328} sizes="216px" className="h-full w-full rounded-full object-cover" />
              </div>
              <p className="mt-6 text-[1.0625rem] leading-snug font-semibold text-forest-900">
                <span className="font-normal text-sage-600">{m.title} </span>
                {m.name}
              </p>
              <p className="mt-1.5 text-sm text-sage-700">{m.role}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={120} className="rule mt-16 border-t pt-6 md:mt-20">
          <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-sage-700">
            <span className="t-label text-sage-600">{t.departments}</span>
            {departments.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesSlider({ lang }: L) {
  const t = ui(lang).home;
  const { services } = getContent(lang);
  return (
    <section className="pt-8 pb-28 md:pt-[7.5rem] md:pb-[12.5rem]">
      <div className="container-site flex flex-wrap items-end justify-between gap-6">
        <Reveal as="h2" className="t-h2 text-forest-900">
          {t.servicesTitle}
        </Reveal>
        <Reveal delay={100}>
          <Button href="/services">{t.seeAll}</Button>
        </Reveal>
      </div>
      <Reveal delay={150} className="mt-12 md:mt-14">
        <Slider label={t.servicesLabel}>
          {services.map((s) => (
            <li key={s.slug} className="w-[min(85vw,34.125rem)] shrink-0 snap-start lg:w-[calc((100%-3rem)/3)]">
              <Link href={`/services/${s.slug}`} className="group block">
                <div className="relative aspect-[546/326] overflow-hidden rounded-sm bg-sage-200">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 1024px) 440px, (min-width: 640px) 546px, 85vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="t-h5 mt-5 text-forest-900">{s.title}</h3>
                <p className="mt-1.5 text-sage-700">{s.subtitle}</p>
              </Link>
            </li>
          ))}
        </Slider>
      </Reveal>
    </section>
  );
}

/* 4. Why Qatar Canadian (dark) */
export function Why({ lang }: L) {
  const t = ui(lang).home;
  const { whyRows } = getContent(lang);
  return (
    <section className="on-dark bg-forest-950 py-20 text-white">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col justify-between gap-12">
            <Reveal as="h2" className="t-display max-w-[7em] text-lime">
              {t.whyTitle}
            </Reveal>
            <Reveal delay={150} className="max-w-[35rem]">
              <p className="text-[0.9375rem] leading-relaxed text-mist">{t.whyP1}</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-mist">{t.whyP2}</p>
              <Button href="/about" className="mt-9">
                {t.aboutCompany}
              </Button>
            </Reveal>
          </div>
          <div className="relative min-h-[28rem] sm:min-h-[37rem] lg:min-h-[46.25rem]">
            <Reveal delay={100} className="absolute top-0 end-0 h-[78%] w-[72%] overflow-hidden rounded-sm lg:w-[78%]">
              <Image src="/images/why-course.webp" alt={t.whyImgA} fill sizes="(min-width: 1024px) 515px, 72vw" className="object-cover" />
            </Reveal>
            <Reveal delay={250} className="absolute bottom-0 start-0 h-[50%] w-[44%] overflow-hidden rounded-sm ring-8 ring-forest-950 lg:start-[11%]">
              <Image src="/images/why-small.webp" alt={t.whyImgB} fill sizes="(min-width: 1024px) 290px, 44vw" className="object-cover" />
            </Reveal>
          </div>
        </div>

        <ol className="mt-16 md:mt-20">
          {whyRows.map((row, i) => (
            <Reveal as="li" key={row.title} delay={i * 80} className="rule-dark grid gap-6 border-b py-8 md:grid-cols-2 md:gap-8 md:py-10">
              <div className="flex items-baseline gap-4 md:gap-6">
                <span className="t-counter tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-2xl font-semibold tracking-[-0.02em]">{row.title}</h3>
              </div>
              <div>
                <Icon name={row.icon} className="h-7 w-7 text-lime" />
                <p className="mt-6 max-w-[34rem] text-[0.9375rem] leading-relaxed text-mist md:mt-10">{row.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 5. Projects stack */
export function Projects({ lang }: L) {
  const t = ui(lang).home;
  const { featuredProjects } = getContent(lang);
  return (
    <section className="py-24 md:py-[7.5rem]">
      <div className="container-site">
        <Reveal as="h2" className="t-h2 mx-auto max-w-[10em] text-center text-forest-900">
          {t.projectsTitle}
        </Reveal>
        <ul className="mx-auto mt-14 max-w-[70.5rem] space-y-8 md:mt-16 md:space-y-14">
          {featuredProjects.map((p) => (
            <Reveal as="li" key={p.slug}>
              <ProjectCard p={p} lang={lang} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-14 flex justify-center md:mt-16">
          <Button href="/projects">{t.exploreProjects}</Button>
        </div>
      </div>
    </section>
  );
}

/* 6. Programmes carousel (takes Greengrow's testimonial slot; no quotes are invented) */
export function Programmes({ lang }: L) {
  const t = ui(lang).home;
  const { programmes } = getContent(lang);
  return (
    <section className="on-dark relative isolate overflow-hidden py-16 text-white md:py-20">
      <Image src="/images/svc-contracting.webp" alt="" fill sizes="100vw" className="-z-20 scale-110 object-cover blur-[18px]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest-950/70" />
      <div className="container-site">
        <Reveal as="h2" className="t-h2 max-w-[10em]">
          {t.programmesTitle}
        </Reveal>
      </div>
      <Reveal delay={150} className="mt-12 md:mt-16">
        <DotCarousel count={programmes.length} label={t.programmesLabel}>
          {programmes.map((p) => (
            <li key={p.project} className="w-[min(88vw,70.5rem)] shrink-0 snap-start">
              <article className="grid h-full gap-3 rounded-sm bg-white p-3 text-forest-900 md:grid-cols-[minmax(0,15rem)_1fr] lg:grid-cols-[minmax(0,26.25rem)_1fr]">
                <div className="flex min-h-56 flex-col justify-between rounded-xs bg-forest-900 p-6 text-white md:min-h-[24rem] lg:min-h-[32.5rem]">
                  <p className="t-stat text-lime">{p.year}</p>
                  <div>
                    <p className="text-lg font-semibold">{p.project}</p>
                    <p className="mt-1 text-sm text-sage-300">{p.client}</p>
                  </div>
                </div>
                <div className="flex flex-col justify-between gap-10 p-4 md:p-10">
                  <p className="t-h5 max-w-[22em] font-medium">{p.text}</p>
                  <div>
                    <p className="t-stat">{p.figure}</p>
                    <p className="t-label mt-2 text-sage-600">{p.figureLabel}</p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </DotCarousel>
      </Reveal>
    </section>
  );
}

/* 7. FAQ */
export function Faq({ lang }: L) {
  const t = ui(lang).home;
  const { faqs } = getContent(lang);
  return (
    <section className="py-24 md:py-[7.5rem]">
      <div className="container-site">
        <Reveal as="h2" className="t-h2 mx-auto max-w-[10em] text-center text-forest-900">
          {t.faqTitle}
        </Reveal>
        <Reveal delay={150} className="mx-auto mt-14 max-w-[55.5rem] space-y-3 md:mt-16">
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className="group rounded-sm bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 font-semibold text-forest-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-xs bg-sage-100 transition-transform duration-300 group-open:rotate-45">
                  <Icon name="plus" className="h-4 w-4" />
                </span>
              </summary>
              <p className="max-w-[68ch] px-6 pb-6 text-[0.9375rem] leading-relaxed text-sage-700">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* 8. Farms (takes Greengrow's blog slot) */
export function Farms({ lang }: L) {
  const t = ui(lang).home;
  const { farms } = getContent(lang);
  return (
    <section className="pb-24 md:pt-[7.5rem] md:pb-[7.5rem]">
      <div className="container-site">
        <Reveal as="h2" className="t-h2 mx-auto max-w-[10em] text-center text-forest-900">
          {t.farmsTitle}
        </Reveal>
        <ul className="mt-14 grid gap-x-6 gap-y-10 md:mt-16 md:grid-cols-3">
          {farms.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 100}>
              <Link href={f.href} className="group block">
                <div className="relative aspect-[432/280] overflow-hidden rounded-sm bg-sage-200">
                  <Image src={f.image} alt={f.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
                </div>
                <p className="mt-4 flex items-center gap-2 text-[0.8125rem] text-sage-700">
                  {f.meta[0]}
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-sage-600" />
                  {f.meta[1]}
                </p>
                <h3 className="mt-2 max-w-[30em] font-semibold text-forest-900 group-hover:underline group-hover:underline-offset-4">{f.title}</h3>
              </Link>
            </Reveal>
          ))}
        </ul>
        <div className="mt-14 flex justify-center md:mt-16">
          <Button href="/supply">{t.farmsSupply}</Button>
        </div>
      </div>
    </section>
  );
}

/* 9. CTA with enquiry form */
export function Cta({ lang }: L) {
  const t = ui(lang).home;
  const { enquiryTypes } = getContent(lang);
  return (
    <section id="enquire" className="relative isolate overflow-hidden pt-24 pb-16 md:pt-[7.5rem] md:pb-[6.5rem]">
      <Image src="/images/cta-bg.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_33_23/0.1)_0%,rgb(11_33_23/0.85)_100%)]" />
      <div className="container-site">
        <Reveal className="grid gap-8 rounded-sm bg-white p-3 md:p-5 lg:grid-cols-[minmax(0,36rem)_1fr] lg:gap-12">
          <figure className="relative hidden min-h-[50rem] overflow-hidden rounded-xs lg:block">
            <Image src="/images/cta-card.webp" alt={t.ctaImgAlt} fill sizes="576px" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(11_33_23/0.85))]" />
            <figcaption className="absolute inset-x-8 bottom-8 text-white">
              <p className="t-h5">{t.ctaCaptionTitle}</p>
              <p className="mt-2 text-sm">{t.ctaCaptionScope}</p>
              <p className="text-sm text-white/80">{t.ctaCaptionMeta}</p>
            </figcaption>
          </figure>
          <div className="px-3 py-6 md:px-4 lg:py-8 lg:pe-10">
            <h2 className="t-h5 text-forest-900">{t.ctaTitle}</h2>
            <p className="mt-2 mb-8 max-w-[44ch] text-sage-700">{t.ctaText}</p>
            <EnquiryForm enquiryTypes={enquiryTypes} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
