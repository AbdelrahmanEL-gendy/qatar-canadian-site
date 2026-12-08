import type { Metadata } from "next";
import { PhotoGallery } from "@/components/gallery";
import { Cta } from "@/components/home";
import { PageIntro } from "@/components/page";
import { getContent } from "@/content";
import { ui } from "@/content/ui";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang, "/gallery", ui(lang).meta.pages.gallery);
}

export default async function GalleryPage({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  const { allProjects, gallery } = getContent(lang);
  const t = ui(lang).gallery;
  const groups = allProjects.map((p) => ({ slug: p.slug, name: p.short }));
  // Interleave projects (round-robin, in case-study order) so "All" opens on a varied mix.
  const lists = allProjects.map((p) => gallery.filter((ph) => ph.project === p.slug));
  const longest = Math.max(...lists.map((l) => l.length));
  const photos = Array.from({ length: longest }, (_, i) => lists.map((l) => l[i])).flat().filter((ph) => ph !== undefined);
  return (
    <>
      <PageIntro title={t.title} lead={t.lead} />
      <section className="pb-24 md:pb-[7.5rem]">
        <div className="container-site">
          <PhotoGallery photos={photos} groups={groups} eager={3} />
        </div>
      </section>
      <Cta lang={lang} />
    </>
  );
}
