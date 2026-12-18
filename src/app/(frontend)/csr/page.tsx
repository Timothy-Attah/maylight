import Link from "next/link";
import { ProjectCTA } from "@/components/shared/ProjectCTA";

export const metadata = {
  title: "Corporate Social Responsibility",
  description:
    "How Maylight supports communities through health, energy access and social impact initiatives.",
};

export default function CSRPage() {
  return (
    <>
      <section className="bg-white pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="container-wide">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E8B923]">
            Company
          </p>
          <h1 className="max-w-4xl text-[2.25rem] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[3rem] lg:text-[3.25rem]">
            Driving positive change — empowering communities, transforming lives
          </h1>
        </div>
      </section>

      {/* Hero image */}
      <section className="relative h-[40vh] min-h-[260px] overflow-hidden bg-navy-800 lg:h-[48vh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/csr.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy-950/50" />
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="container-wide max-w-3xl">
          <h2 className="mb-5 text-[1.5rem] font-bold tracking-tight text-navy-950 sm:text-[1.75rem]">
            Our commitment to CSR
          </h2>
          <p className="text-[15px] leading-[1.8] text-navy-600 sm:text-base">
            Maylight is committed to corporate social responsibility and to
            making a practical difference beyond project sites. Our focus is on
            initiatives that support health awareness, environmental
            sustainability and community welfare — reflecting the same values
            that guide our engineering work.
          </p>
        </div>
      </section>

      {/* Initiative 1 */}
      <section className="border-t border-navy-100 bg-white py-14 lg:py-20">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden bg-navy-200 order-2 lg:order-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/general/interior-2.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E8B923]">
              Health
            </p>
            <h2 className="mb-4 text-[1.5rem] font-bold tracking-tight text-navy-950 sm:text-[1.75rem]">
              I-Care campaign
            </h2>
            <p className="mb-4 text-[15px] leading-[1.75] text-navy-600">
              As part of our health awareness work, we support the I-Care
              Campaign and related community events, including the annual Pink
              Walkathon focused on breast and cervical cancer awareness.
            </p>
            <p className="text-[15px] leading-[1.75] text-navy-600">
              By standing with these initiatives we aim to encourage early
              awareness, solidarity and support for people and families affected
              by these conditions.
            </p>
          </div>
        </div>
      </section>

      {/* Initiative 2 */}
      <section className="border-t border-navy-100 bg-navy-50/50 py-14 lg:py-20">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E8B923]">
              Energy access
            </p>
            <h2 className="mb-4 text-[1.5rem] font-bold tracking-tight text-navy-950 sm:text-[1.75rem]">
              Eco-Power empowerment initiative
            </h2>
            <p className="mb-4 text-[15px] leading-[1.75] text-navy-600">
              We believe reliable, cleaner energy can change daily life. Through
              rural electrification and community-focused solar projects, we
              work toward bringing power to underserved areas across Nigeria.
            </p>
            <p className="text-[15px] leading-[1.75] text-navy-600">
              Access to electricity supports education, small enterprise and
              overall quality of life — aligning our technical strengths with
              long-term social impact.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-navy-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/solar/rooftop.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="container-wide max-w-2xl text-center">
          <h2 className="mb-4 text-[1.35rem] font-bold text-navy-950">
            Partner with us on impact
          </h2>
          <p className="mb-8 text-[15px] leading-relaxed text-navy-600">
            If you would like to collaborate on community, health or energy-access
            initiatives — or discuss how Maylight can support your next project —
            we would be glad to hear from you.
          </p>
          <Link
            href="/contact"
            className="inline-flex rounded-full bg-[#E8B923] px-7 py-3 text-[14px] font-semibold text-white transition hover:bg-[#C9A01A]"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <ProjectCTA />
    </>
  );
}
