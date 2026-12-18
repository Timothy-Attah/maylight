"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sun, Zap, Pipette } from "lucide-react";
import { services } from "@/lib/data";

const iconMap = {
  solar: Sun,
  electrical: Zap,
  piping: Pipette,
};

const bgMap: Record<string, string> = {
  solar: "/images/service-solar.jpg",
  electrical: "/images/service-electrical.jpg",
  piping: "/images/service-piping.jpg",
};

export function ServicesPreview() {
  return (
    <section className="bg-white py-[4.5rem] lg:py-24">
      <div className="container-wide">
        <div className="mx-auto mb-14 max-w-[720px] text-center lg:mb-16">
          <h2 className="mb-4 text-[2rem] font-bold leading-tight tracking-tight text-navy-950 sm:text-[2.5rem]">
            Our Services
          </h2>
          <p className="text-[15px] leading-[1.75] text-navy-600 sm:text-base">
            Our engineering solutions are perfectly tailored for projects of all
            sizes and a vast number of industries including Construction,
            Manufacturing, Infrastructure, Power, Healthcare, Pharmaceuticals,
            Oil and Gas, Governments and Institutions just to mention a few.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="service-card group relative block h-[400px] overflow-hidden text-white sm:h-[420px]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={bgMap[service.slug] || "/images/hero.jpg"}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/55 to-navy-950/25" />
                  <div className="absolute inset-0 bg-[#1a1464]/30 mix-blend-multiply" />

                  <div className="service-icon absolute left-7 z-10 sm:left-8">
                    <Icon className="h-11 w-11 sm:h-12 sm:w-12" strokeWidth={1.4} />
                  </div>

                  <h3 className="service-title absolute left-7 right-7 z-10 text-[1.85rem] font-bold leading-none tracking-tight sm:left-8 sm:right-8 sm:text-[2.1rem]">
                    {service.shortTitle}
                  </h3>

                  <p className="service-desc absolute left-7 right-7 z-10 sm:left-8 sm:right-8">
                    {service.description}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
