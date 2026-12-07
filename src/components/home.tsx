import Image from "next/image";
import Link from "next/link";
import { clientLogos } from "@/content/clients";
import { projectRecord } from "@/content/record";
import { departments, enquiryTypes, faqs, farms, featuredProjects, programmes, services, team, whyRows } from "@/content/site";
import { DotCarousel, EnquiryForm, HeroMedia, Slider } from "./client";
import { CountUp } from "./count-up";
import { ProjectCard } from "./page";
import { Button, Icon, Reveal } from "./ui";

/* 1. Hero: copy anchored bottom-left over the drifting aerial */
export function Hero() {
  return (
    <section className="on-dark relative isolate h-[100svh] max-h-[56.25rem] min-h-[40rem] overflow-hidden bg-forest-950 text-white">
      <HeroMedia
        slides={[
          { src: "/images/reel/qrec-oval-green.webp", project: "Qatar Racing & Equestrian Club", position: "50% 46%", mobilePosition: "12% 50%", alt: "Aerial of the Qatar Racing & Equestrian Club racecourse, its turf track and planted infield" },
          { src: "/images/reel/al-maha-day.webp", project: "Al Maha Island, Lusail", position: "42% 62%", alt: "" },
          { src: "/images/reel/al-sadd-pitch.webp", project: "Al-Sadd Stadium", position: "62% 50%", mobilePosition: "30% 50%", alt: "" },
          { src: "/images/reel/qrec-turf-green.webp", project: "Qatar Racing & Equestrian Club", position: "45% 45%", mobilePosition: "78% 50%", alt: "" },
          { src: "/images/reel/al-khor-park-green.webp", project: "Al-Khor Heritage Park", position: "45% 50%", alt: "" },
          { src: "/images/reel/al-maha-night.webp", project: "Al Maha Island, Lusail", position: "58% 62%", mobilePosition: "46% 70%", alt: "" },
        ]}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_20_13/0.38)_0%,rgb(4_20_13/0.2)_38%,rgb(4_20_13/0.86)_100%),linear-gradient(90deg,rgb(4_20_13/0.5)_0%,rgb(4_20_13/0)_70%)]"
      />
      <div className="container-site relative flex h-full flex-col justify-end pt-[9.5rem] pb-12 md:pb-16">
        <h1 className="t-display intro max-w-[11.5em]" style={{ ["--intro-delay" as string]: "150ms" }}>
          Landscapes engineered for Qatar&rsquo;s climate
        </h1>
        <p className="intro mt-6 max-w-[36rem] text-[1.0625rem] leading-snug text-white/90 md:mt-7 md:text-lg" style={{ ["--intro-delay" as string]: "380ms" }}>
          Design, build and maintenance since 2003 for government, developers and main contractors, supplied from our own farms.
        </p>
        <div className="intro mt-8 flex flex-wrap gap-3 md:mt-10" style={{ ["--intro-delay" as string]: "520ms" }}>
          <Button href="/contact">Request a quote</Button>
          <Button href="/services" variant="white">
            Our services
          </Button>
        </div>
      </div>
    </section>
  );
}

/* 1a. Key figures, counted up on first view */
export function Stats() {
  const items = [
    { value: 20, suffix: "+", unit: "", label: "Years of landscape engineering in Qatar, since 2003" },
    { value: projectRecord.length, suffix: "", unit: "", label: "Governmental and private projects on record" },
    { value: 250000, suffix: "", unit: "m²", label: "Of our own farms and nurseries at Al-Khor, Umm Birka and Abu Samra" },
    { value: 1000000, suffix: "", unit: "m²", label: "Paspalum carpet grass grown on our farms each year", compact: true },
  ];
  return (
    <section aria-labelledby="stats-title" className="pt-16 pb-14 md:pt-24 md:pb-20">
      <h2 id="stats-title" className="sr-only">
        Qatar Canadian in figures
      </h2>
      <Reveal as="div" className="container-site">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-0">
          {items.map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse lg:px-8 rule ${i === 0 ? "lg:pl-0" : "lg:border-l"}`}>
              <dt className="mt-4 max-w-[17rem] text-[0.9375rem] leading-snug text-sage-700">{s.label}</dt>
              <dd className="flex items-baseline gap-1.5 text-[clamp(2.25rem,1.4rem+3.2vw,4.5rem)] leading-none font-semibold tracking-[-0.03em] text-forest-900 tabular-nums">
                <CountUp value={s.value} suffix={s.suffix} format={s.compact ? "compact" : "standard"} />
                {s.unit && <span className="text-[0.42em] font-medium tracking-normal text-forest-700">{s.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

/* 1b. Client logo strip, from the portfolio's "Our Clients" wall */
export function ClientStrip() {
  const n = clientLogos.length;
  return (
    <section aria-labelledby="clients-title" className="rule overflow-hidden border-y py-14 md:py-[4.5rem]">
      <div className="container-site">
        <h2 id="clients-title" className="t-label text-sage-600">
          Clients across government, hospitality and contracting
        </h2>
      </div>
      <div className="mt-10 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] md:mt-12 motion-reduce:[mask-image:none]">
        <ul className="flex w-max animate-[marquee_80s_linear_infinite] items-center hover:[animation-play-state:paused] motion-reduce:mx-auto motion-reduce:w-full motion-reduce:max-w-[86.5rem] motion-reduce:px-5 motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-10">
          {[...clientLogos, ...clientLogos].map((c, i) => {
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
export function Team() {
  return (
    <section className="py-24 md:py-[7.5rem]" aria-labelledby="team">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-20">
          <div>
            <Reveal as="p" className="t-label text-sage-600">
              The team
            </Reveal>
            <Reveal as="h2" id="team" delay={80} className="t-h2 mt-5 max-w-[12em] text-forest-900">
              The people behind every project.
            </Reveal>
          </div>
          <Reveal delay={160} className="max-w-[30rem]">
            <p className="text-[1.0625rem] leading-relaxed text-sage-700">
              A structured core team, from site support and technical staff to top management, with more than 20 years in landscape engineering and maintenance in Qatar.
            </p>
            <Button href="/about" variant="dark" className="mt-8">
              About the company
            </Button>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 md:mt-20 lg:grid-cols-4 lg:gap-8">
          {team.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 90} className="flex flex-col items-center text-center">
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
            <span className="t-label text-sage-600">Departments</span>
            {departments.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesSlider() {
  return (
    <section className="pt-8 pb-28 md:pt-[7.5rem] md:pb-[12.5rem]">
      <div className="container-site flex flex-wrap items-end justify-between gap-6">
        <Reveal as="h2" className="t-h2 text-forest-900">
          Services &amp; supply
        </Reveal>
        <Reveal delay={100}>
          <Button href="/services">See all</Button>
        </Reveal>
      </div>
      <Reveal delay={150} className="mt-12 md:mt-14">
        <Slider label="Services">
          {services.map((s) => (
            <li key={s.slug} className="w-[min(85vw,34.125rem)] shrink-0 snap-start">
              <Link href={`/services#${s.slug}`} className="group block">
                <div className="relative aspect-[546/326] overflow-hidden rounded-sm bg-sage-200">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 640px) 546px, 85vw"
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
export function Why() {
  return (
    <section className="on-dark bg-forest-950 py-20 text-white">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col justify-between gap-12">
            <Reveal as="h2" className="t-display max-w-[7em] text-lime">
              Why Qatar Canadian
            </Reveal>
            <Reveal delay={150} className="max-w-[35rem]">
              <p className="text-[0.9375rem] leading-relaxed text-mist">
                Appoint Qatar Canadian and design, supply and installation sit with one accountable team. Our engineers plan the irrigation, drainage and planting, our farms grow the grass and plants, and our crews install and maintain them.
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-mist">
                Ministries, developers and main contractors have relied on that since 2003.
              </p>
              <Button href="/about" className="mt-9">
                About the company
              </Button>
            </Reveal>
          </div>
          <div className="relative min-h-[28rem] sm:min-h-[37rem] lg:min-h-[46.25rem]">
            <Reveal delay={100} className="absolute top-0 right-0 h-[78%] w-[72%] overflow-hidden rounded-sm lg:w-[78%]">
              <Image src="/images/why-course.webp" alt="Aerial of the QREC racecourse, turf and planted grounds" fill sizes="(min-width: 1024px) 515px, 72vw" className="object-cover" />
            </Reveal>
            <Reveal delay={250} className="absolute bottom-0 left-0 h-[50%] w-[44%] overflow-hidden rounded-sm ring-8 ring-forest-950 lg:left-[11%]">
              <Image src="/images/why-small.webp" alt="Planting a tree at the Al Kharsaah site" fill sizes="(min-width: 1024px) 290px, 44vw" className="object-cover" />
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
export function Projects() {
  return (
    <section className="py-24 md:py-[7.5rem]">
      <div className="container-site">
        <Reveal as="h2" className="t-h2 mx-auto max-w-[10em] text-center text-forest-900">
          Projects delivered across Qatar
        </Reveal>
        <ul className="mx-auto mt-14 max-w-[70.5rem] space-y-8 md:mt-16 md:space-y-14">
          {featuredProjects.map((p) => (
            <Reveal as="li" key={p.slug}>
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-14 flex justify-center md:mt-16">
          <Button href="/projects">Explore all projects</Button>
        </div>
      </div>
    </section>
  );
}

/* 6. Programmes carousel (takes Greengrow's testimonial slot; no quotes are invented) */
export function Programmes() {
  return (
    <section className="on-dark relative isolate overflow-hidden py-16 text-white md:py-20">
      <Image src="/images/svc-contracting.webp" alt="" fill sizes="100vw" className="-z-20 scale-110 object-cover blur-[18px]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest-950/70" />
      <div className="container-site">
        <Reveal as="h2" className="t-h2 max-w-[10em]">
          Trusted on Qatar&rsquo;s largest landscapes
        </Reveal>
      </div>
      <Reveal delay={150} className="mt-12 md:mt-16">
        <DotCarousel count={programmes.length} label="Programmes">
          {programmes.map((p) => (
            <li key={p.project} className="w-[min(88vw,70.5rem)] shrink-0 snap-start">
              <article className="grid h-full gap-3 rounded-sm bg-white p-3 text-forest-900 md:grid-cols-[minmax(0,26.25rem)_1fr]">
                <div className="flex min-h-56 flex-col justify-between rounded-xs bg-forest-900 p-6 text-white md:min-h-[32.5rem]">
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
export function Faq() {
  return (
    <section className="py-24 md:py-[7.5rem]">
      <div className="container-site">
        <Reveal as="h2" className="t-h2 mx-auto max-w-[10em] text-center text-forest-900">
          Questions clients ask us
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
export function Farms() {
  return (
    <section className="pb-24 md:pt-[7.5rem] md:pb-[7.5rem]">
      <div className="container-site">
        <Reveal as="h2" className="t-h2 mx-auto max-w-[10em] text-center text-forest-900">
          Grown on our own farms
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
          <Button href="/supply">Farms &amp; supply</Button>
        </div>
      </div>
    </section>
  );
}

/* 9. CTA with enquiry form */
export function Cta() {
  return (
    <section id="enquire" className="relative isolate overflow-hidden pt-24 pb-16 md:pt-[7.5rem] md:pb-[6.5rem]">
      <Image src="/images/cta-bg.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_33_23/0.1)_0%,rgb(11_33_23/0.85)_100%)]" />
      <div className="container-site">
        <Reveal className="grid gap-8 rounded-sm bg-white p-3 md:p-5 lg:grid-cols-[minmax(0,36rem)_1fr] lg:gap-12">
          <figure className="relative hidden min-h-[50rem] overflow-hidden rounded-xs lg:block">
            <Image src="/images/cta-card.webp" alt="Turf and club circuit at the Qatar Racing & Equestrian Club" fill sizes="576px" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(11_33_23/0.85))]" />
            <figcaption className="absolute inset-x-8 bottom-8 text-white">
              <p className="t-h5">Qatar Racing &amp; Equestrian Club</p>
              <p className="mt-2 text-sm">Club circuit, park, parking and shading</p>
              <p className="text-sm text-white/80">Doha, completed 2023</p>
            </figcaption>
          </figure>
          <div className="px-3 py-6 md:px-4 lg:py-8 lg:pr-10">
            <h2 className="t-h5 text-forest-900">Start your next project</h2>
            <p className="mt-2 mb-8 max-w-[44ch] text-sage-700">
              Tell us about the site and scope. We quote for design, contracting, supply and maintenance.
            </p>
            <EnquiryForm enquiryTypes={enquiryTypes} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
