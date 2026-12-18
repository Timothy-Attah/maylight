import { notFound } from "next/navigation";
import { services } from "@/lib/data";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { ProjectCTA } from "@/components/shared/ProjectCTA";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <ServiceDetail service={service} />
      <ProjectsPreview />
      <ProjectCTA />
    </>
  );
}
