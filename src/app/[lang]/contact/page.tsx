import type { Metadata } from "next";
import { EnquiryForm } from "@/components/client";
import { Icon, Reveal } from "@/components/ui";
import { getContent } from "@/content";
import { ui } from "@/content/ui";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  const m = ui(lang).meta.pages.contact;
  return pageMeta(lang, "/contact", m);
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  const { company, enquiryTypes } = getContent(lang);
  const t = ui(lang);
  const c = t.contact;
  return (
    <section className="pt-[9.5rem] pb-20 md:pt-[11.5rem] md:pb-28">
      <div className="container-site">
        <h1 className="t-h2 intro mx-auto max-w-[11em] text-center text-forest-900" style={{ ["--intro-delay" as string]: "150ms" }}>
          {c.title}
        </h1>
        <p className="intro mx-auto mt-5 max-w-[44ch] text-center text-sage-700" style={{ ["--intro-delay" as string]: "300ms" }}>
          {c.lead}
        </p>

        <Reveal delay={200} className="mx-auto mt-12 grid max-w-[70.5rem] gap-10 rounded-sm bg-white p-6 md:mt-16 md:p-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            <div>
              <p className="t-label text-sage-600">{c.callUs}</p>
              <a href={company.phoneHref} className="mt-2 inline-flex items-center gap-2 text-2xl font-semibold text-forest-900 tabular-nums hover:text-forest-700">
                <Icon name="phone" className="h-5 w-5" />
                <span dir="ltr">{company.phone}</span>
              </a>
            </div>
            <div>
              <p className="t-label text-sage-600">{c.emailUs}</p>
              <ul className="mt-2 space-y-1">
                {company.emails.map((e) => (
                  <li key={e}>
                    <a href={`mailto:${e}`} dir="ltr" className="font-semibold text-forest-900 underline-offset-4 hover:text-forest-700 hover:underline">
                      {e}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="t-label text-sage-600">{t.common.headOffice}</p>
              <p className="mt-2 font-semibold text-forest-900">{company.city}</p>
            </div>
            <div>
              <p className="t-label text-sage-600">{c.farms}</p>
              <p className="mt-2 text-forest-900">{c.farmsList}</p>
            </div>
            <div className="rule mt-auto border-t pt-6 text-sm text-sage-700">{c.sign}</div>
          </div>
          <div>
            <h2 className="t-h5 mb-8 text-forest-900">{c.formTitle}</h2>
            <EnquiryForm enquiryTypes={enquiryTypes} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
