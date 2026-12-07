import type { Metadata } from "next";
import { Cta } from "@/components/home";
import { PageIntro, ProjectCard, ProjectTile } from "@/components/page";
import { RecordTable } from "@/components/record-table";
import { Reveal } from "@/components/ui";
import { projectRecord } from "@/content/record";
import { featuredProjects, moreProjects } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Landscape, irrigation and grass projects delivered by Qatar Canadian Co. since 2003, including QREC, the Lusail Palaces, Al Bidda Park and Al Kharsaah Solar Power Plant.",
};

export default function ProjectsPage() {
  const gov = projectRecord.filter((r) => r.type === "Governmental").length;
  return (
    <>
      <PageIntro
        title="Projects delivered across Qatar"
        aside={
          <dl className="grid max-w-[33rem] grid-cols-3 gap-6 lg:ml-auto">
            {[
              { v: String(projectRecord.length), l: "Projects on record" },
              { v: String(gov), l: "Governmental" },
              { v: "2004", l: "First project" },
            ].map((s) => (
              <div key={s.l} className="rule flex flex-col-reverse border-b pb-3">
                <dt className="mt-3 text-sm text-sage-700">{s.l}</dt>
                <dd className="t-stat text-forest-900">{s.v}</dd>
              </div>
            ))}
          </dl>
        }
      />
      <section className="pb-24 md:pb-[7.5rem]">
        <ul className="container-site space-y-8 md:space-y-14">
          {featuredProjects.map((p, i) => (
            <Reveal as="li" key={p.slug} className="mx-auto max-w-[70.5rem]">
              <ProjectCard p={p} priority={i === 0} />
            </Reveal>
          ))}
        </ul>
      </section>
      <section className="pb-24 md:pb-[7.5rem]" aria-labelledby="more-projects">
        <div className="container-site">
          <Reveal as="h2" id="more-projects" className="t-h2 max-w-[12em] text-forest-900">
            More case studies
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 3) * 80}>
                <ProjectTile p={p} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="pb-24 md:pb-[7.5rem]" aria-labelledby="record">
        <div className="container-site">
          <Reveal as="h2" id="record" className="t-h2 max-w-[10em] text-forest-900">
            The full project record
          </Reveal>
          <Reveal delay={120} className="mt-10 md:mt-12">
            <RecordTable rows={projectRecord} />
          </Reveal>
        </div>
      </section>
      <Cta />
    </>
  );
}
