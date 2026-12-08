import type { LegalDoc } from "@/content/legal";
import { ui } from "@/content/ui";
import Link from "./link";

/** Long-form legal page: title, last-updated date, a jump list and numbered sections. */
export function LegalPage({ doc, lang }: { doc: LegalDoc; lang: string }) {
  const t = ui(lang);
  return (
    <article className="pt-[9.5rem] pb-24 md:pt-[11.5rem] md:pb-[7.5rem]">
      <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,18rem)_minmax(0,46rem)] lg:gap-20">
        <header className="lg:col-span-2">
          <h1 className="t-h2 intro text-forest-900" style={{ ["--intro-delay" as string]: "150ms" }}>
            {doc.title}
          </h1>
          <p className="t-label intro mt-6 text-sage-600" style={{ ["--intro-delay" as string]: "250ms" }}>
            {t.legal.updated}: {t.legal.updatedDate}
          </p>
        </header>

        <nav aria-labelledby="toc" className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="toc" className="t-label text-sage-600">
            {t.legal.contents}
          </h2>
          <ol className="mt-4 space-y-2 text-[0.9375rem]">
            {doc.sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex gap-3 text-sage-700 transition-colors hover:text-forest-900">
                  <span className="w-5 shrink-0 font-mono text-sm tabular-nums">{i + 1}</span>
                  {s.h}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-[46rem] text-[1.0625rem] leading-relaxed text-sage-700">
          <p className="t-h5 font-medium text-forest-900">{doc.intro}</p>
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="rule mt-12 scroll-mt-28 border-t pt-8">
              <h2 id={`${s.id}-h`} className="flex gap-4 text-2xl font-semibold tracking-[-0.02em] text-forest-900">
                <span className="font-mono text-base leading-[2.1] font-medium text-sage-600 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                {s.h}
              </h2>
              {s.p?.map((para) => (
                <p key={para} className="mt-4">
                  {para}
                </p>
              ))}
              {s.list && (
                <ul className="mt-4 space-y-2">
                  {s.list.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.75em] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-forest-700" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {s.after?.map((para) => (
                <p key={para} className="mt-4">
                  {para}
                </p>
              ))}
              {s.id === "contact" && (
                <p className="mt-6">
                  <Link href="/contact" className="font-semibold text-forest-900 underline underline-offset-4">
                    {t.common.contact}
                  </Link>
                </p>
              )}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
