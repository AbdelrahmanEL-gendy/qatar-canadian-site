import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PhotoGallery } from "@/components/gallery";
import { Cta } from "@/components/home";
import Link from "@/components/link";
import { ProjectTile } from "@/components/page";
import { Icon, Reveal, SpecRow } from "@/components/ui";
import { getContent } from "@/content";
import { allProjects as projectSlugs } from "@/content/site";
import { ui } from "@/content/ui";
import { breadcrumbLd, ldJson, metaDescription, pageMeta } from "@/lib/seo";

// Every project page is prerendered from generateStaticParams; unknown slugs 404.
export const instant = false;

export function generateStaticParams() {
  return projectSlugs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getContent(lang).allProjects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta(lang, `/projects/${slug}`, {
    title: p.name,
    // A short factual summary for search results; the long case-study text stays on the page.
    description: metaDescription(
      lang === "ar"
        ? `${p.name}: ${p.headline}. ${p.scope}. العميل: ${p.client}${p.completed ? `، ${p.completed}` : ""}.`
        : `${p.name}: ${p.headline}. ${p.scope}. Client: ${p.client}${p.completed ? `, ${p.completed}` : ""}.`,
    ),
    image: { url: p.wide, width: 1600, height: 700, alt: p.wideAlt },
  });
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const { allProjects, services, projectPhotos, nav } = getContent(lang);
  const t = ui(lang);
  const i = allProjects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = allProjects[i];
  const next = allProjects[(i + 1) % allProjects.length];
  const others = [1, 2, 3].map((k) => allProjects[(i + k) % allProjects.length]);
  const photos = projectPhotos(p.slug).filter((ph) => ph.src !== p.wide);
  const usedServices = services.filter((s) => s.projects.includes(p.slug));
  const crumbs = breadcrumbLd(lang, [
    { name: t.common.home, path: "/" },
    { name: nav.find((n) => n.href === "/projects")?.label ?? t.common.allProjects, path: "/projects" },
    { name: p.name, path: `/projects/${p.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(crumbs)} />
      <section className="pt-[9.5rem] pb-14 md:pt-[11.5rem] md:pb-20">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-8">
          <div>
            <Link href="/projects" className="intro inline-flex items-center gap-2 text-sm font-semibold text-sage-700 transition-colors hover:text-forest-900">
              <Icon name="arrow-left" className="h-4 w-4" /> {t.common.allProjects}
            </Link>
            <h1 className="t-h2 intro mt-6 max-w-[11em] text-forest-900" style={{ ["--intro-delay" as string]: "150ms" }}>
              {p.name}
            </h1>
            <p className="intro mt-6 max-w-[36ch] text-lg leading-snug text-sage-700" style={{ ["--intro-delay" as string]: "250ms" }}>
              {p.headline}.
            </p>
          </div>
          <div className="intro w-full lg:max-w-[30rem] lg:justify-self-end lg:pt-12" style={{ ["--intro-delay" as string]: "300ms" }}>
            <dl className="space-y-5">
              <SpecRow label={t.common.client} value={p.client} />
              {p.contractor && <SpecRow label={t.common.mainContractor} value={p.contractor} />}
              {p.location && <SpecRow label={t.common.location} value={p.location} />}
              <SpecRow label={t.common.projectType} value={p.type === "Governmental" ? t.common.governmental : t.common.private} />
              {p.completed && <SpecRow label={t.common.completed} value={p.completed} />}
            </dl>
          </div>
        </div>
      </section>

      <div className="container-site">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sage-200 sm:aspect-[16/7]">
          <Image src={p.wide} alt={p.wideAlt} fill priority sizes="(min-width: 1384px) 1344px, 100vw" className="object-cover" />
        </Reveal>
      </div>

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-8">
          <Reveal className="lg:pe-12">
            <p className="t-label text-sage-600">{t.project.scopeOfWork}</p>
            {p.figures.length > 0 && (
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-1">
                {p.figures.map((f) => (
                  <div key={f.label} className="rule flex flex-col-reverse border-t pt-4">
                    <dt className="mt-2 text-sm leading-snug text-sage-700">{f.label}</dt>
                    <dd className="text-[clamp(1.75rem,1.4rem+1vw,2.375rem)] leading-none font-semibold tracking-[-0.02em] text-forest-900">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>
          <Reveal delay={120} className="max-w-[44rem]">
            <p className="t-h5 font-medium text-forest-900">{p.scope}.</p>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-sage-700">{p.description}</p>
            {p.works.length > 0 && (
              <ul className="mt-10">
                {p.works.map((w, k) => (
                  <li key={w} className="rule flex items-baseline gap-5 border-b py-3.5 text-forest-900">
                    <span className="w-7 shrink-0 font-mono text-sm text-sage-600 tabular-nums">{String(k + 1).padStart(2, "0")}</span>
                    {w}
                  </li>
                ))}
              </ul>
            )}
            {usedServices.length > 0 && (
              <div className="mt-10">
                <p className="t-label text-sage-600">{t.project.servicesOn}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {usedServices.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-1.5 rounded-xs bg-white px-3.5 py-2 text-sm font-semibold text-forest-900 transition-colors hover:bg-sage-100">
                        {s.title}
                        <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="pb-20 md:pb-28" aria-labelledby="photos">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal as="h2" id="photos" className="t-h2 max-w-[12em] text-forest-900">
                {t.project.photos}
              </Reveal>
              <Reveal delay={100}>
                <Link href="/gallery" className="inline-flex items-center gap-1.5 font-semibold text-forest-800 hover:text-forest-950">
                  {t.project.fullGallery} <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>
            <Reveal delay={120} className="mt-12">
              <PhotoGallery photos={photos} groups={[{ slug: p.slug, name: p.short }]} showFilters={false} showProjectLinks={false} />
            </Reveal>
          </div>
        </section>
      )}

      <section className="pb-20 md:pb-28" aria-labelledby="more">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal as="h2" id="more" className="t-h2 max-w-[12em] text-forest-900">
              {t.project.moreProjects}
            </Reveal>
            <Reveal delay={100}>
              <Link href={`/projects/${next.slug}`} className="inline-flex items-center gap-1.5 font-semibold text-forest-800 hover:text-forest-950">
                {t.project.next(next.short)} <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o, k) => (
              <Reveal as="li" key={o.slug} delay={k * 80}>
                <ProjectTile p={o} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Cta lang={lang} />
    </>
  );
}
