import Link from "next/link";

export function ProjectCTA() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="container-wide">
        <div className="grid items-stretch overflow-hidden lg:grid-cols-12">
          <div className="relative aspect-[4/3] bg-navy-200 lg:col-span-4 lg:aspect-auto lg:min-h-[320px]">
            {/* <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy-300 to-navy-500">
              <span className="text-xs font-medium uppercase tracking-wider text-white/55">
                Team photo
              </span>
            </div> */}
            <img
              src="/images/team/team.png"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center bg-white px-8 py-11 sm:px-11 lg:col-span-4 lg:px-12 lg:py-14">
            <h3 className="mb-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-navy-950">
              Have an upcoming project?
            </h3>
            <p className="mb-7 max-w-[260px] text-[14.5px] leading-relaxed text-navy-600">
              If you have any questions or would like to discuss your project,
              don&apos;t hesitate to reach out to us.
            </p>
            <Link
              href="/contact/start-a-project"
              className="inline-flex w-fit items-center rounded-full bg-[#E8B923] px-6 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#C9A01A]"
            >
              Start a Project
            </Link>
          </div>

          <div className="flex flex-col justify-center bg-[#0a0a1a] px-8 py-11 sm:px-11 lg:col-span-4 lg:px-12 lg:py-14">
            <h3 className="mb-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white">
              Need a free consultancy?
            </h3>
            <p className="mb-7 max-w-[260px] text-[14.5px] leading-relaxed text-white/60">
              Needing more information or not sure where to start from?
              we&apos;re here to help you figure it out
            </p>
            <Link
              href="/contact"
              className="inline-flex w-fit items-center rounded-full border border-white/25 px-6 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-white/10"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
