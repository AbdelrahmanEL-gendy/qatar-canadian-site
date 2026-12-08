import { getContent } from "@/content";
import { ui } from "@/content/ui";
import { Year } from "./client";
import Link from "./link";
import { Icon, Logo, RollLabel } from "./ui";

export function Footer({ lang }: { lang: string }) {
  const { company, nav, services } = getContent(lang);
  const t = ui(lang).common;
  const columns = [
    {
      title: t.company,
      links: [{ label: t.home, href: "/" }, ...nav, { label: t.contact, href: "/contact" }],
    },
    {
      title: t.services,
      links: services.slice(0, 6).map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    },
  ];

  return (
    <footer className="on-dark bg-forest-950 pt-[7.5rem] pb-8 text-white">
      <div className="container-site">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-8">
          <div>
            <Link href="/" aria-label={t.homeAria} className="inline-block rounded-sm bg-white px-6 py-5">
              <Logo lang={lang} />
            </Link>
            <p className="t-label mt-10 text-sage-300">{t.talkToTeam}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2 rounded-sm bg-forest-800 p-1.5 ps-5">
              <a href={company.phoneHref} className="flex flex-1 items-center gap-3 py-2.5 text-[0.9375rem] font-medium text-white transition-colors hover:text-lime">
                <Icon name="phone" className="h-4 w-4 text-lime" />
                <span dir="ltr" className="whitespace-nowrap tabular-nums">
                  {company.phone}
                </span>
              </a>
              <Link href="/contact" className="btn btn-lime btn-sm">
                <RollLabel>{t.requestQuote}</RollLabel>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:justify-self-end lg:gap-x-20">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="t-label text-sage-300">{col.title}</h2>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-[1.0625rem] text-white transition-colors hover:text-lime">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="t-label text-sage-300">{t.headOffice}</h2>
              <address className="mt-5 space-y-3 text-[1.0625rem] not-italic">
                <p>{company.city}</p>
                <p>
                  <a href={company.phoneHref} dir="ltr" className="tabular-nums transition-colors hover:text-lime">
                    {company.phone}
                  </a>
                </p>
                <p className="text-sage-300">{t.farmsLine}</p>
              </address>
            </div>
          </div>
        </div>

        <div className="rule-dark mt-24 flex flex-col gap-3 border-t pt-8 text-sm text-sage-300 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © <Year /> {company.name}
            {lang === "ar" ? "، " : " "}
            {t.rights}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-lime">
                {t.privacy}
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-lime">
                {t.terms}
              </Link>
            </li>
          </ul>
          <p>
            {company.tagline} · {t.since} {company.founded}
          </p>
        </div>
      </div>
    </footer>
  );
}
