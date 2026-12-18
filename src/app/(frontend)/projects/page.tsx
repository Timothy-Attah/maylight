import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { ProjectCTA } from "@/components/shared/ProjectCTA";
import { getPublishedProjects } from "@/lib/payload";

export const metadata = {
  title: "Projects",
  description:
    "Explore Maylight solar, electrical and piping projects across Nigeria.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <>
      <section className="bg-white pt-28 pb-10 lg:pt-36 lg:pb-12">
        <div className="container-wide">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E8B923]">
            Our Work
          </p>
          <h1 className="max-w-3xl text-[2.25rem] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[3rem] lg:text-[3.25rem]">
            We are committed to delivering innovative and cost-effective
            solutions for our clients
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-navy-600 sm:text-base">
            Welcome to our projects page — a showcase of solar, electrical and
            piping engineering work delivered for clients across Nigeria. Each
            project reflects our focus on quality, safety and long-term
            performance.
          </p>
        </div>
      </section>

      <ProjectsGrid projects={projects} />
      <ProjectCTA />
    </>
  );
}
