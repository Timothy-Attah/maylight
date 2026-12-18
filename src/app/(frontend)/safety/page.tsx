import Link from "next/link";
import { ProjectCTA } from "@/components/shared/ProjectCTA";

export const metadata = {
  title: "Safety and Environment",
  description:
    "Maylight’s approach to safety, quality systems and responsible site practice.",
};

const benefits = [
  {
    title: "Enhanced client confidence",
    body: "A structured quality and safety approach helps us meet client expectations consistently — building trust over the life of each project.",
  },
  {
    title: "Continuous improvement",
    body: "We review processes regularly so we can tighten delivery, reduce waste and stay competitive as standards and technologies evolve.",
  },
  {
    title: "Improved efficiency",
    body: "Clear procedures and disciplined site practice reduce rework and downtime, which supports safer and more predictable outcomes for clients.",
  },
  {
    title: "Better risk management",
    body: "Hazards are identified early, controls are planned into the work, and teams are briefed so residual risk stays under control on site.",
  },
];

const toolboxTopics = [
  "Hazard identification",
  "Job-specific safety",
  "Equipment safety",
  "Safe work practices",
  "Emergency response",
];

export default function SafetyPage() {
  return (
    <>
      <section className="bg-white pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="container-wide">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E8B923]">
            Company
          </p>
          <h1 className="max-w-4xl text-[2.25rem] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[3rem] lg:text-[3.25rem]">
            We take safety and quality seriously on every site we work on
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-navy-600 sm:text-base">
            Safety and environmental care are part of how Maylight delivers
            solar, electrical and piping work. We aim for zero harm, disciplined
            quality control and practices that protect people and the sites we
            work on.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-[#E8B923] px-6 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#C9A01A]"
          >
            Start a Project
          </Link>
        </div>
      </section>

      {/* Image band */}
      <section className="relative h-[38vh] min-h-[240px] overflow-hidden bg-navy-800 lg:h-[46vh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/safety.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy-950/45" />
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="container-wide">
          <h2 className="mb-10 max-w-xl text-[1.5rem] font-bold tracking-tight text-navy-950 sm:text-[1.75rem]">
            Key benefits of our quality and safety approach
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {benefits.map((b) => (
              <div key={b.title} className="border-t border-navy-200 pt-5">
                <h3 className="mb-3 text-[15px] font-semibold text-navy-950">
                  {b.title}
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-navy-600">
                  {b.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Walk the talk */}
      <section className="bg-navy-50/60 py-14 lg:py-20">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E8B923]">
              We also walk the talk
            </p>
            <h2 className="mb-5 text-[1.75rem] font-bold tracking-tight text-navy-950 sm:text-[2rem]">
              Daily toolbox meetings
            </h2>
            <p className="mb-5 text-[15px] leading-[1.75] text-navy-600">
              Short safety briefings at the start of each shift keep teams
              aligned on the day’s risks and controls. They are a practical way
              to share information, raise concerns and reinforce safe work
              before tools come out.
            </p>
            <p className="mb-4 text-[14px] font-semibold text-navy-800">
              Typical topics include:
            </p>
            <ul className="space-y-2">
              {toolboxTopics.map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-2.5 text-[14.5px] text-navy-600"
                >
                  <span className="h-[2px] w-3 shrink-0 bg-[#E8B923]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-navy-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/electrical/db-board.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="container-wide grid gap-8 md:grid-cols-3">
          {[
            {
              title: "British Safety Council",
              body: "Membership supporting continuous improvement in health and safety practice.",
            },
            {
              title: "HSE recognition",
              body: "Recognised for compliant delivery on major projects, including extended periods without lost-time injury.",
            },
            {
              title: "Environmental care",
              body: "Site discipline, waste control and energy-efficient solutions that reduce impact where we work.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-sm border border-navy-100 p-6">
              <h3 className="mb-2 text-[15px] font-semibold text-navy-950">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[1.65] text-navy-600">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ProjectCTA />
    </>
  );
}
