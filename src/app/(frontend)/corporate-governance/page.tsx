import Link from "next/link";
import { ProjectCTA } from "@/components/shared/ProjectCTA";

export const metadata = {
  title: "Corporate Governance",
  description:
    "Maylight’s commitment to ethical behaviour, transparency and responsible engineering practice.",
};

const principles = [
  {
    title: "Transparency and accountability",
    body: "We keep clients and stakeholders informed with clear reporting and open communication. Our teams are accountable for delivery quality, safety, and commercial integrity on every project.",
  },
  {
    title: "Ethical behaviour",
    body: "Integrity, fairness and respect guide how we work with clients, partners and colleagues. A clear code of conduct sets expectations for everyone who represents Maylight.",
  },
  {
    title: "Compliance with laws and regulations",
    body: "We operate within applicable laws and industry regulations in every jurisdiction we serve. Internal policies and reviews help keep design, procurement and site work aligned with those requirements.",
  },
  {
    title: "Board oversight",
    body: "Leadership provides strategic direction and oversight of governance, values and management performance so operations stay consistent with our principles.",
  },
  {
    title: "Risk management",
    body: "We identify commercial, technical and HSE risks early and maintain practices to reduce and respond to them as projects evolve.",
  },
  {
    title: "Sustainability",
    body: "We aim to limit environmental impact and support the communities where we work — through safer systems, efficient energy solutions and responsible site practice.",
  },
];

export default function CorporateGovernancePage() {
  return (
    <>
      <section className="bg-white pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="container-wide">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E8B923]">
            Company
          </p>
          <h1 className="max-w-4xl text-[2.25rem] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[3rem] lg:text-[3.35rem]">
            We are committed to upholding the highest standards of ethical
            behaviour and transparency
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-navy-600 sm:text-base">
            Good corporate governance sits at the centre of how Maylight plans,
            delivers and supports solar, electrical and piping projects. We hold
            ourselves to clear standards of ethics and openness in every part of
            the business.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center rounded-full bg-[#E8B923] px-6 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#C9A01A]"
          >
            Start a Project
          </Link>
        </div>
      </section>

      <section className="border-t border-navy-100 bg-white py-14 lg:py-20">
        <div className="container-wide">
          <h2 className="mb-10 max-w-xl text-[1.5rem] font-bold tracking-tight text-navy-950 sm:text-[1.75rem]">
            Our corporate governance practices are based on the following
            principles
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <div
                key={p.title}
                className="border-t border-navy-200 pt-5"
              >
                <h3 className="mb-3 text-[15px] font-semibold text-navy-950">
                  {p.title}
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-navy-600">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-50/60 py-14 lg:py-16">
        <div className="container-wide max-w-2xl">
          <h2 className="mb-4 text-[1.35rem] font-bold text-navy-950">
            Quality management
          </h2>
          <p className="mb-6 text-[15px] leading-[1.75] text-navy-600">
            We run a practical quality management approach that aims to meet or
            exceed client expectations on safety, documentation and delivery
            consistency across solar, electrical and piping works.
          </p>
          <Link
            href="/about"
            className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#E8B923]"
          >
            Learn more about Maylight →
          </Link>
        </div>
      </section>

      <ProjectCTA />
    </>
  );
}
