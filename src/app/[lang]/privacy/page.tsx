import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";
import { legalDoc } from "@/content/legal";
import { ui } from "@/content/ui";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang, "/privacy", ui(lang).meta.pages.privacy);
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  return <LegalPage doc={legalDoc(lang, "privacy")} lang={lang} />;
}
