import type { Metadata } from "next";
import Image from "next/image";
import { Cta } from "@/components/home";
import Link from "@/components/link";
import { PageIntro, Statement, WideImage } from "@/components/page";
import { Button, Reveal } from "@/components/ui";
import { getContent } from "@/content";
import { ui } from "@/content/ui";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang, "/services", ui(lang).meta.pages.services);
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  const { services } = getContent(lang);
  const t = ui(lang);
  const s = t.services;
  return (
    <>
      <PageIntro title={s.title} lead={s.lead} />
      <WideImage src="/images/hero.webp" alt={s.wideAlt} priority />
      <Statement label={s.overview} action={<Button href="/contact">{t.common.requestQuote}</Button>}>
        {s.statement}
      </Statement>

      <section className="on-dark bg-forest-950 py-20 text-white md:py-28">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal as="h2" className="t-h2 text-white">
              {s.whatWeDo}
            </Reveal>
            <Reveal as="p" delay={100} className="max-w-[24rem] text-sm text-mist">
              {s.eachService}
            </Reveal>
          </div>
          <ul className="mt-14 space-y-6">
            {services.map((sv) => (
              <Reveal as="li" key={sv.slug} id={sv.slug} className="scroll-mt-28">
                <article className="grid gap-6 md:grid-cols-[minmax(0,28rem)_1fr] md:gap-10">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-forest-800">
                    <Image src={sv.image} alt={sv.alt} fill sizes="(min-width: 768px) 448px, 100vw" className="object-cover" />
                  </div>
                  <div className="rule-dark flex flex-col border-b pb-8 md:pt-2">
                    <h3 className="text-2xl font-semibold tracking-[-0.02em]">
                      <Link href={`/services/${sv.slug}`} className="transition-colors hover:text-lime">
                        {sv.title}
                      </Link>
                    </h3>
                    <p className="mt-3 max-w-[56ch] text-[0.9375rem] leading-relaxed text-mist">{sv.summary}</p>
                    <ul className="mt-6 grid gap-x-8 gap-y-2 text-[0.9375rem] sm:grid-cols-2">
                      {sv.scope.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-lime" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3 md:mt-auto md:pt-8">
                      <Button href={`/services/${sv.slug}`} size="sm" aria-label={s.detailsAria(sv.title)}>
                        {s.details}
                      </Button>
                      <Button href="/contact" size="sm" variant="white" aria-label={s.enquireAria(sv.title)}>
                        {s.enquire}
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Cta lang={lang} />
    </>
  );
}
