import Image from "next/image";
import Link from "./link";
import type { ReactNode } from "react";
import type { Project } from "@/content/site";
import { ui } from "@/content/ui";
import { Button, Icon, Reveal, SpecRow } from "./ui";

/** Inner-page title block (Greengrow's left-aligned 72px page heading). */
export function PageIntro({
  title,
  aside,
  lead,
  centered = false,
}: {
  title: string;
  aside?: ReactNode;
  lead?: string;
  centered?: boolean;
}) {
  return (
    <section className="pt-[9.5rem] pb-14 md:pt-[11.5rem] md:pb-16">
      <div className={`container-site ${aside ? "grid gap-10 lg:grid-cols-2 lg:gap-8" : ""}`}>
        <div className={centered ? "mx-auto text-center" : undefined}>
          <h1 className={`t-h2 intro max-w-[12em] text-forest-900 ${centered ? "mx-auto" : ""}`} style={{ ["--intro-delay" as string]: "150ms" }}>
            {title}
          </h1>
          {lead && (
            <p className={`intro mt-5 max-w-[44ch] text-sage-700 ${centered ? "mx-auto" : ""}`} style={{ ["--intro-delay" as string]: "300ms" }}>
              {lead}
            </p>
          )}
        </div>
        {aside && (
          <div className="intro lg:pt-2" style={{ ["--intro-delay" as string]: "350ms" }}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}

/** Mono label on the left, large statement on the right (Greengrow overview block). */
export function Statement({ label, children, action }: { label: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="py-20 md:py-28">
      <div className="container-site grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-8">
        <Reveal as="p" className="t-label text-sage-600">
          {label}
        </Reveal>
        <Reveal delay={120}>
          <p className="max-w-[24em] text-[clamp(1.625rem,1.2rem+1.6vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-forest-900">
            {children}
          </p>
          {action && <div className="mt-10">{action}</div>}
        </Reveal>
      </div>
    </section>
  );
}

export function WideImage({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="container-site">
      <Reveal className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sage-200 sm:aspect-[16/7]">
        <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1384px) 1344px, 100vw" className="object-cover" />
      </Reveal>
    </div>
  );
}

export function ProjectCard({ p, lang, priority = false }: { p: Project; lang: string; priority?: boolean }) {
  const t = ui(lang).common;
  return (
    <article className="grid gap-6 rounded-sm bg-white p-3 md:grid-cols-2 md:gap-8 lg:grid-cols-[minmax(0,33.125rem)_1fr]">
      <div className="relative aspect-square overflow-hidden rounded-xs bg-sage-200">
        <Image src={p.image} alt={p.alt} fill priority={priority} sizes="(min-width: 1024px) 530px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-col px-2 pt-2 pb-4 md:px-0 md:pt-5 md:pe-8">
        <h3 className="t-h5 text-forest-900">{p.name}</h3>
        <dl className="mt-8 space-y-5 md:mt-12">
          <SpecRow label={t.client} value={p.client} />
          {p.contractor && <SpecRow label={t.mainContractor} value={p.contractor} />}
          {p.completed && <SpecRow label={t.completed} value={p.completed} />}
          <SpecRow label={t.scope} value={p.scope} />
        </dl>
        <div className="mt-8 md:mt-auto md:pt-10">
          <Button href={`/projects/${p.slug}`} variant="mist" aria-label={t.viewProjectAria(p.name)}>
            {t.viewProject}
          </Button>
        </div>
      </div>
    </article>
  );
}

/** Compact linked project card for grids (service pages, related projects). */
export function ProjectTile({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.slug}`} className="group block h-full rounded-sm bg-white p-2.5 transition-colors hover:bg-sage-100">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xs bg-sage-200">
        <Image
          src={p.image}
          alt={p.alt}
          fill
          sizes="(min-width: 1024px) 430px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="flex items-start justify-between gap-4 px-2 pt-4 pb-2">
        <div>
          <h3 className="text-lg leading-tight font-semibold text-forest-900">{p.name}</h3>
          <p className="mt-1.5 text-sm text-sage-700">
            {p.completed ? `${p.client} · ${p.completed}` : p.client}
          </p>
        </div>
        <Icon name="arrow-up-right" className="mt-0.5 h-5 w-5 shrink-0 text-forest-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
      </div>
    </Link>
  );
}

/** Lime "Since 2003" marquee from Greengrow's about page. */
export function Marquee({ text }: { text: string }) {
  const items = Array.from({ length: 6 }, (_, i) => i);
  return (
    <div aria-hidden="true" dir="ltr" className="overflow-hidden py-10 select-none md:py-16">
      <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-[0.35em] text-[clamp(4.5rem,3rem+7vw,10rem)] leading-none font-semibold tracking-[-0.03em] text-lime motion-reduce:animate-none">
        {items.map((i) => (
          <span key={i} dir="auto" className="whitespace-nowrap">
            {text}
          </span>
        ))}
        {items.map((i) => (
          <span key={`b${i}`} dir="auto" className="whitespace-nowrap">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
