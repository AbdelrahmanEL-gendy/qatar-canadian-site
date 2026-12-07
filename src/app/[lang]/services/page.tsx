import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/home";
import { PageIntro, Statement, WideImage } from "@/components/page";
import { Button, Reveal } from "@/components/ui";
import { services } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Landscape design, contracting, carpet grass supply, irrigation and drainage, tree transplanting, lighting and hardscape works across Qatar.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Services & supply" lead="Design, build, supply and maintenance from one accountable landscape team." />
      <WideImage src="/images/hero.webp" alt="Aerial of the QREC racecourse, club park and Doha skyline" priority />
      <Statement label="Overview" action={<Button href="/contact">Request a quote</Button>}>
        Qatar Canadian covers the full landscape life cycle, from design engineering and GSAS-aligned planting to installation, carpet grass from our own farms, and maintenance after handover.
      </Statement>

      <section className="on-dark bg-forest-950 py-20 text-white md:py-28">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal as="h2" className="t-h2 text-white">
              What we do
            </Reveal>
            <Reveal as="p" delay={100} className="max-w-[24rem] text-sm text-mist">
              Each service is available on its own or as part of a design-and-build package.
            </Reveal>
          </div>
          <ul className="mt-14 space-y-6">
            {services.map((s) => (
              <Reveal as="li" key={s.slug} id={s.slug} className="scroll-mt-28">
                <article className="grid gap-6 md:grid-cols-[minmax(0,28rem)_1fr] md:gap-10">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-forest-800">
                    <Image src={s.image} alt={s.alt} fill sizes="(min-width: 768px) 448px, 100vw" className="object-cover" />
                  </div>
                  <div className="rule-dark flex flex-col border-b pb-8 md:pt-2">
                    <h3 className="text-2xl font-semibold tracking-[-0.02em]">
                      <Link href={`/services/${s.slug}`} className="transition-colors hover:text-lime">
                        {s.title}
                      </Link>
                    </h3>
                    <p className="mt-3 max-w-[56ch] text-[0.9375rem] leading-relaxed text-mist">{s.summary}</p>
                    <ul className="mt-6 grid gap-x-8 gap-y-2 text-[0.9375rem] sm:grid-cols-2">
                      {s.scope.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-lime" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3 md:mt-auto md:pt-8">
                      <Button href={`/services/${s.slug}`} size="sm" aria-label={`${s.title}: service details`}>
                        Service details
                      </Button>
                      <Button href="/contact" size="sm" variant="white" aria-label={`Enquire about ${s.title.toLowerCase()}`}>
                        Enquire
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Cta />
    </>
  );
}
