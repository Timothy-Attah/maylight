import { Hero } from "@/components/home/Hero";
import { IntroText } from "@/components/home/IntroText";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { Clients } from "@/components/home/Clients";
import { ProjectCTA } from "@/components/shared/ProjectCTA";
import { Sectors } from "@/components/home/Sectors";

export default function HoSEPage() {
  return (
    <>
      <Hero />
      <IntroText />
      <ServicesPreview />
      <ProjectsPreview />
      <Clients />
      <ProjectCTA />
      <Sectors />
    </>
  );
}
