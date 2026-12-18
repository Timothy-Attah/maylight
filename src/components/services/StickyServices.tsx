"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { services } from "@/lib/data";

const serviceImages: Record<string, string> = {
  solar: "/images/service-solar.jpg",
  electrical: "/images/service-electrical.jpg",
  piping: "/images/service-piping.jpg",
};

export function StickyServices() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const total = services.length;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(total - 1, Math.floor(v * total));
    setActive(idx);
  });

  const current = services[active];
  const imageSrc =
    serviceImages[current.slug] || "/images/hero.jpg";

  return (
    <>
      {/* ── Desktop: sticky scroll ── */}
      <div
        ref={containerRef}
        className="relative hidden lg:block"
        style={{ height: `${total * 100}vh` }}
      >
        <div className="sticky top-0 flex h-screen items-center overflow-hidden bg-white">
          <div className="container-wide grid w-full grid-cols-12 items-center gap-12">
            <div className="col-span-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.slug}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="mb-5 text-[13px] font-medium tracking-wide text-navy-400">
                    {active + 1} / {total}
                  </p>
                  <h2 className="mb-5 text-[3rem] font-bold leading-none tracking-tight text-navy-950">
                    {current.shortTitle}
                  </h2>
                  <p className="max-w-sm text-[15px] leading-[1.7] text-navy-600">
                    {current.stickyIntro}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 flex gap-2">
                {services.map((s, i) => (
                  <div
                    key={s.slug}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === active
                        ? "w-8 bg-[#E8B923]"
                        : "w-4 bg-navy-200"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="relative col-span-8">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-200">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.slug + "-img"}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imageSrc}
                      alt={current.shortTitle}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-8 right-8 max-w-[360px] bg-white p-7 shadow-xl shadow-navy-900/10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.slug + "-card"}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4 }}
                    >
                      <p className="mb-6 text-[15px] leading-[1.65] text-navy-700">
                        {current.stickyCard}
                      </p>
                      <Link
                        href={`/services/${current.slug}`}
                        className="inline-flex items-center rounded-full bg-[#E8B923] px-6 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#C9A01A]"
                      >
                        Learn More
                      </Link>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile: stacked cards ── */}
      <div className="space-y-14 bg-white py-16 lg:hidden">
        {services.map((service, i) => (
          <div key={service.slug} className="container-wide">
            <p className="mb-3 text-[13px] font-medium text-navy-400">
              {i + 1} / {total}
            </p>
            <h2 className="mb-4 text-[2rem] font-bold tracking-tight text-navy-950">
              {service.shortTitle}
            </h2>
            <p className="mb-6 text-[15px] leading-[1.7] text-navy-600">
              {service.stickyIntro}
            </p>
            <div className="overflow-hidden bg-navy-200">
              <div className="relative aspect-[16/10]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={serviceImages[service.slug] || "/images/hero.jpg"}
                  alt={service.shortTitle}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="bg-white p-5 shadow-lg">
                <p className="mb-4 text-[14px] leading-[1.65] text-navy-700">
                  {service.stickyCard}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex rounded-full bg-[#E8B923] px-5 py-2.5 text-[13px] font-semibold text-white"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
