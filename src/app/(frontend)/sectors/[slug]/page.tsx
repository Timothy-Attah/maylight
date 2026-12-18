import { notFound } from "next/navigation";
import { sectorDetails, getSector } from "@/lib/sectors";
import { SectorDetailView } from "@/components/sectors/SectorDetail";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sectorDetails.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) return {};
  return { title: `${sector.title} Sector`, description: sector.intro };
}

export default async function SectorPage({ params }: Props) {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) notFound();

  return (
    <>
      <SectorDetailView sector={sector} />
      <ProjectsPreview />

      {/* Dark CTA */}
      <section className="bg-[#0a0a1a] py-16 lg:py-20">
        <div className="container-wide max-w-3xl text-center">
          <h2 className="mb-4 text-[1.75rem] font-bold leading-tight text-white sm:text-[2.15rem]">
            {sector.ctaTitle}
          </h2>
          <p className="mb-8 text-[15px] text-white/60">{sector.ctaBody}</p>
          <Link
            href="/contact"
            className="inline-flex rounded-full bg-[#E8B923] px-7 py-3 text-[14px] font-semibold text-white transition hover:bg-[#C9A01A]"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}
