import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  getPublishedProjects,
} from "@/lib/payload";
import {
  ProjectGallery,
  ProjectMosaic,
} from "@/components/projects/ProjectGallery";
import { ProjectCTA } from "@/components/shared/ProjectCTA";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.description };
}

export const dynamic = "force-dynamic";

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const all = await getPublishedProjects();
  const index = all.findIndex((p) => p.slug === slug);
  const nextProject = all[(index + 1) % all.length] ?? null;
  const related = all.filter((p) => p.slug !== slug).slice(0, 3);
  const images = project.galleryUrls?.length
    ? project.galleryUrls
    : project.coverUrl
      ? [project.coverUrl]
      : [];

  const meta = [
    { label: "Project summary", value: project.summary },
    { label: "Name of client", value: project.client },
    { label: "Country", value: project.country },
    { label: "Project location", value: project.location },
    { label: "Address", value: project.address },
    { label: "Start date (mth/yr)", value: project.startDate },
    ...(project.spaceUsage
      ? [{ label: "Space usage", value: project.spaceUsage }]
      : []),
    { label: "Completion date (mth/yr)", value: project.completionDate },
  ];

  return (
    <>
      <section className="bg-white pt-28 pb-8 lg:pt-36 lg:pb-10">
        <div className="container-wide">
          <Link
            href="/projects"
            className="mb-5 inline-flex text-[13px] font-medium text-navy-500 hover:text-navy-800"
          >
            ← All projects
          </Link>
          <h1 className="max-w-4xl text-[1.85rem] font-bold leading-[1.2] tracking-tight text-navy-950 sm:text-[2.5rem] lg:text-[2.75rem]">
            {project.title}
          </h1>
          <div className="mt-6 h-[3px] w-full max-w-4xl bg-[#E8B923]" />
        </div>
      </section>

      <section className="bg-white pb-14 lg:pb-16">
        <div className="container-wide">
          <ProjectMosaic count={project.galleryCount} images={images} />
        </div>
      </section>

      <section className="border-t border-navy-100 bg-white py-14 lg:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-[1.35rem] font-bold leading-snug text-navy-950 sm:text-[1.5rem]">
              {project.title}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {meta.map((row) => (
                <Meta key={row.label} label={row.label} value={row.value} />
              ))}
            </div>
            <div className="mt-8 border-t border-navy-100 pt-8">
              <Meta
                label="Services provided"
                value={project.servicesProvided}
              />
            </div>
            {project.description && (
              <div className="mt-8">
                <p className="text-[15px] leading-[1.75] text-navy-700">
                  {project.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white pb-16 lg:pb-20">
        <div className="container-wide">
          <ProjectGallery
            count={project.galleryCount}
            title={project.title}
            images={images}
          />
        </div>
      </section>

      <section className="border-t border-navy-100 bg-white py-14 lg:py-16">
        <div className="container-wide">
          <p className="mb-8 text-[13px] font-medium text-navy-400">Related</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group block"
              >
                <div className="relative mb-3 aspect-[4/3] overflow-hidden bg-navy-200">
                  {p.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.coverUrl}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-navy-300 to-navy-600 transition-transform duration-500 group-hover:scale-105" />
                  )}
                </div>
                <h3 className="line-clamp-2 text-[14px] font-semibold leading-snug text-navy-900 group-hover:text-navy-700">
                  {p.title}
                </h3>
                <p className="mt-1 text-[12px] text-navy-400">
                  {p.startDate} · Similar post
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {nextProject && (
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group relative block overflow-hidden bg-navy-900"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-navy-700 via-navy-900 to-navy-950 transition-transform duration-700 group-hover:scale-105" />
          <div className="relative mx-auto flex min-h-[280px] max-w-[1400px] flex-col items-center justify-center px-5 py-16 text-center lg:min-h-[340px] lg:px-10">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">
              Next Project
            </p>
            <h2 className="max-w-3xl text-[1.5rem] font-bold leading-snug text-white sm:text-[2rem] lg:text-[2.25rem]">
              {nextProject.title}
            </h2>
          </div>
        </Link>
      )}

      <ProjectCTA />
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E8B923]">
        {label}
      </p>
      <p className="text-[14.5px] leading-snug text-navy-800">{value}</p>
    </div>
  );
}
