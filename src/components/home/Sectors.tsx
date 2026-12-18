"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { sectors } from "@/lib/data";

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

export function Sectors() {
  const [active, setActive] = useState(false);

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: true,
      containScroll: false,
    },
    [
      Autoplay({
        delay: 2800,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        playOnInit: true,
      }),
    ]
  );

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const spring = { damping: 25, stiffness: 400, mass: 0.3 };
  const cursorX = useSpring(mouseX, spring);
  const cursorY = useSpring(mouseY, spring);

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    },
    [mouseX, mouseY]
  );

  return (
    <section
      className="relative overflow-hidden bg-white py-[4.5rem] lg:py-24"
      onMouseMove={onMove}
      onMouseLeave={() => setActive(false)}
    >
      {/* Red arrow cursor — only while hovering a sector card */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[60] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#E8B923] text-white"
        style={{ left: cursorX, top: cursorY }}
        animate={{
          opacity: active ? 1 : 0,
          scale: active ? 1 : 0.25,
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      >
        <span className="flex gap-0.5 text-[15px] font-light leading-none">
          <span>‹</span>
          <span>›</span>
        </span>
      </motion.div>

      <div className="container-wide">
        <div className="mx-auto mb-12 max-w-[720px] text-center lg:mb-14">
          <h2 className="mb-4 text-[2rem] font-bold tracking-tight text-navy-950 sm:text-[2.5rem]">
            Sectors we Serve
          </h2>
          <p className="text-[15px] leading-[1.75] text-navy-600 sm:text-base">
            Corporations, industries, developers, architects, and consultants
            across industries rely on Maylight&apos;s build and engineering
            process to elevate standards across the continuum of project
            delivery, improving the speed and efficiency of their projects.
          </p>
        </div>
      </div>

      {/* Auto-scrolling carousel */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 pl-5 lg:pl-10">
          {/* Duplicate list for smoother visual loop */}
          {[...sectors, ...sectors].map((sector, i) => (
            <div
              key={`${sector.slug}-${i}`}
              className="min-w-0 shrink-0 grow-0 basis-[260px] sm:basis-[280px]"
              onMouseEnter={() => setActive(true)}
              onMouseLeave={() => setActive(false)}
            >
              <Link
                href={`/sectors/${sector.slug}`}
                className={`group block ${active ? "cursor-none" : ""}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-navy-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sectorImages[sector.slug] || "/images/hero.jpg"}
                    alt={sector.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-lg font-semibold text-white sm:text-xl">
                      {sector.title}
                    </h3>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
