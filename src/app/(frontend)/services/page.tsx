import Link from "next/link";
import { StickyServices } from "@/components/services/StickyServices";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { ProjectCTA } from "@/components/shared/ProjectCTA";

export const metadata = {
  title: "Services",
  description:
    "Solar, electrical and piping engineering solutions from Maylight.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-28 pb-16 lg:pt-36 lg:pb-20">
        <div className="container-wide">
          <h1 className="max-w-4xl text-[2.4rem] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[3.25rem] lg:text-[3.75rem]">
            Solving complex engineering challenges through cutting-edge
            engineering expertise
          </h1>
        </div>
      </section>

      {/* Intro band with team photo */}
      <section className="relative overflow-hidden bg-[#c4a574]">
        <div className="container-wide relative grid min-h-[380px] items-center py-16 lg:min-h-[440px] lg:grid-cols-2 lg:py-0">
          {/* Text panel */}
          <div className="relative z-10 max-w-lg rounded-sm bg-white/25 p-8 backdrop-blur-[2px] sm:p-10 lg:my-16">
            <p className="mb-5 text-[15px] leading-[1.75] text-navy-900">
              At Maylight, we focus on solar, electrical, and piping contracting
              solutions that will improve the value of clients&apos; projects
              regardless of your industry by removing the obstacles to quality,
              timely and cost-efficient delivery.
            </p>
            <p className="text-[15px] leading-[1.75] text-navy-900">
              At Maylight SEP, we believe in building long-term relationships
              with our clients based on trust, collaboration, and exceptional
              service. We are committed to making a positive impact on society
              and the environment through our work, and we look forward to
              serving you with the same level of excellence our clients expect.
            </p>
          </div>

          {/* Team photo placeholder */}
          <div className="absolute inset-0 lg:relative lg:min-h-[440px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/electrical/plant-room.jpg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-navy-950/25 lg:bg-transparent" />
            {/* Soft fade so text stays readable on mobile */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#c4a574]/90 via-[#c4a574]/40 to-transparent lg:hidden" />
          </div>
        </div>
      </section>

      {/* Sticky scroll services */}
      <StickyServices />
      {/* Projects + CTA */}
      <ProjectsPreview />
      <ProjectCTA />
    </>
  );
}
