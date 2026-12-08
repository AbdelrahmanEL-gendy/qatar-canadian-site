import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";
import { legalDoc } from "@/content/legal";
import { ui } from "@/content/ui";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang, "/terms", ui(lang).meta.pages.terms);
}

export default async function TermsPage({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  return <LegalPage doc={legalDoc(lang, "terms")} lang={lang} />;
}
