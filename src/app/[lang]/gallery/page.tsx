import type { Metadata } from "next";
import { PhotoGallery } from "@/components/gallery";
import { Cta } from "@/components/home";
import { PageIntro } from "@/components/page";
import { gallery } from "@/content/gallery";
import { allProjects } from "@/content/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Qatar Canadian landscape projects across Qatar, from the QREC racecourse to Al Kharsaah Solar Power Plant.",
};

export default function GalleryPage() {
  const groups = allProjects.map((p) => ({ slug: p.slug, name: p.short }));
  // Interleave projects (round-robin, in case-study order) so "All" opens on a varied mix.
  const lists = allProjects.map((p) => gallery.filter((ph) => ph.project === p.slug));
  const longest = Math.max(...lists.map((l) => l.length));
  const photos = Array.from({ length: longest }, (_, i) => lists.map((l) => l[i])).flat().filter((ph) => ph !== undefined);
  return (
    <>
      <PageIntro title="Project gallery" lead="Photos from our sites across Qatar. Select any photo to view it full screen." />
      <section className="pb-24 md:pb-[7.5rem]">
        <div className="container-site">
          <PhotoGallery photos={photos} groups={groups} eager={3} />
        </div>
      </section>
      <Cta />
    </>
  );
}
