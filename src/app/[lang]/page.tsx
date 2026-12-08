import type { Metadata } from "next";
import { ClientStrip, Cta, Faq, Farms, Hero, Programmes, Projects, ServicesSlider, Stats, Team, Why } from "@/components/home";
import { ui } from "@/content/ui";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const m = ui(lang).meta.pages.home;
  return pageMeta(lang, "/", { title: m.title, description: m.description, absoluteTitle: true });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  return (
    <>
      <Hero lang={lang} />
      <Stats lang={lang} />
      <ClientStrip lang={lang} />
      <Team lang={lang} />
      <ServicesSlider lang={lang} />
      <Why lang={lang} />
      <Projects lang={lang} />
      <Programmes lang={lang} />
      <Faq lang={lang} />
      <Farms lang={lang} />
      <Cta lang={lang} />
    </>
  );
}
