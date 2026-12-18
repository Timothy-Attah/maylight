"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  MotionValue,
  useInView,
} from "framer-motion";
import type { SectorDetail as SectorDetailType } from "@/lib/sectors";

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

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative mr-[0.28em] inline-block">
      <span className="text-navy-950/20">{children}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0 text-navy-950">
        {children}
      </motion.span>
    </span>
  );
}

function ScrollText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.55"],
  });
  const words = text.split(" ");
  return (
    <p
      ref={ref}
      className="max-w-3xl text-[1.5rem] font-medium leading-[1.35] tracking-[-0.02em] sm:text-[1.85rem] lg:text-[2.15rem] lg:leading-[1.3]"
    >
      {words.map((w, i) => {
        const start = i / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>
            {w}
          </Word>
        );
      })}
    </p>
  );
}

export function SectorDetailView({ sector }: { sector: SectorDetailType }) {
  const offeringsRef = useRef<HTMLDivElement>(null);
  const whyRef = useRef<HTMLDivElement>(null);
  const offeringsIn = useInView(offeringsRef, { once: true, margin: "-60px" });
  const whyIn = useInView(whyRef, { once: true, margin: "-60px" });

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[50vh] items-end overflow-hidden bg-navy-950 pb-16 pt-32 lg:min-h-[56vh] lg:pb-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={sectorImages[sector.slug] || "/images/hero.jpg"}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/45 to-navy-950/30" />
        <div className="container-wide relative">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/45">
            Sectors · {sector.title}
          </p>
          <h1 className="max-w-4xl font-serif text-[clamp(1.9rem,4.2vw,3.25rem)] font-normal leading-[1.18] text-white">
            {sector.heroTitle}
          </h1>
        </div>
      </section>

      {/* Intro scroll text */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-wide">
          <ScrollText text={sector.intro} />
          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-2 text-[14px] font-semibold text-[#E8B923]"
          >
            Start a Project <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* Offerings */}
      <section className="border-t border-navy-100 bg-white py-16 lg:py-20">
        <div ref={offeringsRef} className="container-wide grid gap-10 md:grid-cols-3">
          {sector.offerings.map((o, i) => (
            <motion.div
              key={o.title}
              initial={{ opacity: 0, y: 20 }}
              animate={offeringsIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.12 }}
            >
              <h3 className="mb-3 text-[15px] font-semibold text-[#E8B923]">
                {o.title}
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-navy-600">{o.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-[#0a0a1a] py-16 lg:py-24">
        <div className="container-wide">
          <h2 className="mb-12 max-w-xl text-[2rem] font-bold leading-tight text-white sm:text-[2.5rem]">
            {sector.whyTitle}
          </h2>
          <div ref={whyRef} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {sector.why.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 16 }}
                animate={whyIn ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <h3 className="mb-3 text-[15px] font-semibold text-white">
                  {w.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-white/60">{w.body}</p>
              </motion.div>
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-12 inline-flex items-center gap-2 text-[14px] font-semibold text-[#E8B923]"
          >
            Start a Project <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
