"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function ProjectCTA() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-wide">
        <div className="grid overflow-hidden rounded-3xl border border-navy-100 lg:grid-cols-2">
          {/* Left - photo placeholder + text */}
          <div className="flex flex-col justify-center bg-navy-50 p-8 sm:p-12 lg:p-14">
            <div className="mb-6 aspect-[4/3] max-w-xs overflow-hidden rounded-2xl bg-gradient-to-br from-navy-200 to-navy-400 lg:mb-0 lg:hidden" />
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-navy-500">
              Have an upcoming project?
            </h3>
            <p className="mb-6 max-w-sm text-navy-700">
              If you have any questions or would like to discuss your project,
              don&apos;t hesitate to reach out to us.
            </p>
            <Link
              href="/contact"
              className="inline-flex w-fit items-center rounded-full bg-solar-500 px-6 py-3 text-sm font-semibold text-navy-950 transition hover:bg-solar-400"
            >
              Start a Project
            </Link>
          </div>

          {/* Right - dark card */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center bg-navy-950 p-8 sm:p-12 lg:p-14"
          >
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-solar-400">
              Need a free consultancy?
            </h3>
            <p className="mb-6 max-w-sm text-navy-300">
              Needing more information or not sure where to start from? We&apos;re
              here to help you figure it out.
            </p>
            <Link
              href="/contact"
              className="inline-flex w-fit items-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
