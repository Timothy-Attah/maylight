"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { sectorDetails } from "@/lib/sectors";

const sectorImages: Record<string, string> = {
  construction: "/images/sectors/construction.jpg",
  banking: "/images/sectors/banking.jpg",
  energy: "/images/sectors/energy.jpg",
  healthcare: "/images/sectors/healthcare.jpg",
  "information-technology": "/images/sectors/information-technology.jpg",
  manufacturing: "/images/sectors/manufacturing.jpg",
  "oil-and-gas": "/images/sectors/oil-and-gas.jpg",
  retail: "/images/sectors/retail.jpg",
  transportation: "/images/sectors/transportation.jpg",
};
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { ProjectCTA } from "@/components/shared/ProjectCTA";

export default function SectorsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-28 pb-16 lg:pt-36 lg:pb-20">
        <div className="container-wide">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl text-[2.25rem] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[3rem] lg:text-[3.5rem]"
          >
            We are a crucial component of the planning, design, installation,
            and maintenance of your project
          </motion.h1>
        </div>
      </section>

      {/* Why we stand out */}
      <section className="bg-[#0a0a1a] py-16 lg:py-20">
        <div className="container-wide grid items-start gap-10 lg:grid-cols-[auto_1fr] lg:gap-16">
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/10"
              aria-label="Play video"
            >
              <Play className="h-5 w-5 fill-white" />
            </button>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
              Why we stand out
            </span>
          </div>
          <div className="max-w-2xl space-y-5 text-[15px] leading-[1.75] text-white/70 lg:text-base">
            <p>
              While each sector has its unique needs and requirements, our
              experience working across sectors has numerous benefits, giving us
              a broader understanding of different industries and the unique
              engineering or construction challenges they face.
            </p>
            <p>
              Also helping us stay up-to-date with the latest trends and
              technologies in solar, electrical and piping systems. That&apos;s
              why a Maylight project is an experience of new ideas and solutions
              — and a competitive advantage to our clients.
            </p>
          </div>
        </div>
      </section>

      {/* Sector grid */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-wide">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sectorDetails.map((sector, i) => (
              <motion.div
                key={sector.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              >
                <Link
                  href={`/sectors/${sector.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden bg-navy-200"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sectorImages[sector.slug] || "/images/hero.jpg"}
                    alt={sector.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
                  {/* Hover reveal bar */}
                  <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#E8B923] transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h2 className="text-xl font-semibold text-white transition group-hover:translate-x-1">
                      {sector.title}
                    </h2>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProjectsPreview />
      <ProjectCTA />
    </>
  );
}
