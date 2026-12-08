import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PhotoGallery } from "@/components/gallery";
import { Cta } from "@/components/home";
import Link from "@/components/link";
import { ProjectTile } from "@/components/page";
import { Button, Icon, Reveal } from "@/components/ui";
import { getContent } from "@/content";
import { services as serviceSlugs } from "@/content/site";
import { ui } from "@/content/ui";
import { SITE_URL, absolute, breadcrumbLd, ldJson, pageMeta } from "@/lib/seo";

// Every service page is prerendered from generateStaticParams; unknown slugs 404.
export const instant = false;

export function generateStaticParams() {
  return serviceSlugs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const s = getContent(lang).services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta(lang, `/services/${slug}`, {
    title: s.title,
    description: s.summary,
    image: { url: s.banner ?? s.image, width: 1600, height: 900, alt: s.alt },
  });
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  const { services, allProjects, galleryFor, nav } = getContent(lang);
  const t = ui(lang);
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const related = s.projects.map((p) => allProjects.find((x) => x.slug === p)).filter((p) => p !== undefined);
  const photos = s.photos.map((src) => galleryFor(src)).filter((p) => p !== undefined);
  const others = services.filter((x) => x.slug !== s.slug);
  const ld = [
    breadcrumbLd(lang, [
      { name: t.common.home, path: "/" },
      { name: nav.find((n) => n.href === "/services")?.label ?? t.common.allServices, path: "/services" },
      { name: s.title, path: `/services/${s.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      description: s.summary,
      url: absolute(lang, `/services/${s.slug}`),
      areaServed: { "@type": "Country", name: lang === "ar" ? "قطر" : "Qatar" },
      provider: { "@id": `${SITE_URL}/#organization` },
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(ld)} />
      <section className="pt-[9.5rem] pb-14 md:pt-[11.5rem] md:pb-16">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-8">
          <div>
            <Link href="/services" className="intro inline-flex items-center gap-2 text-sm font-semibold text-sage-700 transition-colors hover:text-forest-900">
              <Icon name="arrow-left" className="h-4 w-4" /> {t.common.allServices}
            </Link>
            <h1 className="t-h2 intro mt-6 max-w-[11em] text-forest-900" style={{ ["--intro-delay" as string]: "150ms" }}>
              {s.title}
            </h1>
          </div>
          <div className="intro flex flex-col justify-end lg:max-w-[33rem] lg:justify-self-end" style={{ ["--intro-delay" as string]: "300ms" }}>
            <p className="text-lg leading-snug text-sage-700">{s.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact">{t.common.requestQuote}</Button>
              <Button href="/projects" variant="mist">
                {t.service.seeProjects}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container-site">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sage-200 sm:aspect-[16/7]">
          <Image src={s.banner ?? s.image} alt={s.alt} fill priority sizes="(min-width: 1384px) 1344px, 100vw" className="object-cover" />
        </Reveal>
      </div>

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-8">
          <Reveal className="lg:pe-12">
            <p className="t-label text-sage-600">{t.services.overview}</p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-1">
              {s.facts.map((f) => (
                <div key={f.label} className="rule flex flex-col-reverse border-t pt-4">
                  <dt className="mt-2 text-sm leading-snug text-sage-700">{f.label}</dt>
                  <dd className="text-[clamp(1.75rem,1.4rem+1vw,2.375rem)] leading-none font-semibold tracking-[-0.02em] text-forest-900">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={120} className="max-w-[44rem]">
            <p className="t-h5 font-medium text-forest-900">{s.intro[0]}</p>
            {s.intro.slice(1).map((para) => (
              <p key={para} className="mt-6 text-[1.0625rem] leading-relaxed text-sage-700">
                {para}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="on-dark bg-forest-950 py-20 text-white md:py-28" aria-labelledby="included">
        <div className="container-site">
          <Reveal as="h2" id="included" className="t-h2 max-w-[12em] text-white">
            {t.service.covers}
          </Reveal>
          <div className={`mt-14 grid gap-12 ${s.groups.length > 1 ? "lg:grid-cols-2 lg:gap-16" : ""}`}>
            {s.groups.map((g, gi) => (
              <Reveal key={g.title} delay={gi * 100}>
                <h3 className="t-label text-lime">{g.title}</h3>
                <ol className="mt-6">
                  {g.items.map((item, i) => (
                    <li key={item} className="rule-dark flex items-baseline gap-5 border-b py-4 text-[1.0625rem]">
                      <span className="w-7 shrink-0 font-mono text-sm text-sage-300 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="pt-20 md:pt-28" aria-labelledby="photos">
          <div className="container-site">
            <Reveal as="h2" id="photos" className="t-h2 max-w-[12em] text-forest-900">
              {t.service.onSite}
            </Reveal>
            <Reveal delay={120} className="mt-12">
              <PhotoGallery photos={photos} groups={related.map((p) => ({ slug: p.slug, name: p.short }))} showFilters={false} />
            </Reveal>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="py-20 md:py-28" aria-labelledby="delivered">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal as="h2" id="delivered" className="t-h2 max-w-[12em] text-forest-900">
                {t.service.delivered}
              </Reveal>
              <Reveal delay={100}>
                <Button href="/projects" variant="dark">
                  {t.common.allProjects}
                </Button>
              </Reveal>
            </div>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 6).map((p, i) => (
                <Reveal as="li" key={p.slug} delay={i * 80}>
                  <ProjectTile p={p} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="pb-20 md:pb-28" aria-labelledby="other-services">
        <div className="container-site">
          <h2 id="other-services" className="t-label text-sage-600">
            {t.service.others}
          </h2>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-sm bg-sage-200 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="group flex h-full items-center justify-between gap-4 bg-white px-5 py-5 transition-colors hover:bg-sage-100">
                  <span>
                    <span className="block font-semibold text-forest-900">{o.title}</span>
                    <span className="mt-1 block text-sm text-sage-700">{o.subtitle}</span>
                  </span>
                  <Icon name="arrow-right" className="h-5 w-5 shrink-0 text-forest-700 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta lang={lang} />
    </>
  );
}
