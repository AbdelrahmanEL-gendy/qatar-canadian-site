import type { Metadata } from "next";
import { EnquiryForm } from "@/components/client";
import { Icon, Reveal } from "@/components/ui";
import { company, enquiryTypes } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a quote for landscape design, contracting, carpet grass supply or maintenance in Qatar.",
};

export default function ContactPage() {
  return (
    <section className="pt-[9.5rem] pb-24 md:pt-[11.5rem] md:pb-[7.5rem]">
      <div className="container-site">
        <h1 className="t-h2 intro mx-auto max-w-[11em] text-center text-forest-900" style={{ ["--intro-delay" as string]: "150ms" }}>
          Planning a landscape? Talk to us
        </h1>
        <p className="intro mx-auto mt-5 max-w-[44ch] text-center text-sage-700" style={{ ["--intro-delay" as string]: "300ms" }}>
          Quotes, supply orders and pre-qualification requests all go to our projects team.
        </p>

        <Reveal delay={200} className="mx-auto mt-14 grid max-w-[70.5rem] gap-10 rounded-sm bg-white p-6 md:mt-16 md:p-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            <div>
              <p className="t-label text-sage-600">Call us</p>
              <a href={company.phoneHref} className="mt-2 inline-flex items-center gap-2 text-xl font-semibold text-forest-900 tabular-nums hover:text-forest-700">
                <Icon name="phone" className="h-5 w-5" />
                {company.phone}
              </a>
            </div>
            <div>
              <p className="t-label text-sage-600">Head office</p>
              <p className="mt-2 font-semibold text-forest-900">{company.city}</p>
            </div>
            <div>
              <p className="t-label text-sage-600">Farms and nurseries</p>
              <p className="mt-2 text-forest-900">Al-Khor, Umm Birka and Abu Samra</p>
            </div>
            <div className="rule mt-auto border-t pt-6 text-sm text-sage-700">
              Landscape Technology &amp; Engineering Design, since 2003.
            </div>
          </div>
          <div>
            <h2 className="t-h5 mb-8 text-forest-900">Start your next project</h2>
            <EnquiryForm enquiryTypes={enquiryTypes} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
