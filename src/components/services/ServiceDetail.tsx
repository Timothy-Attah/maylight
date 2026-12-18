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
import type { Service } from "@/lib/data";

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
      <motion.span
        style={{ opacity }}
        className="absolute left-0 top-0 text-navy-950"
      >
        {children}
      </motion.span>
    </span>
  );
}

function ScrollRevealText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.5"],
  });
  const words = text.split(" ");

  return (
    <p
      ref={ref}
      className="text-[1.5rem] font-medium leading-[1.35] tracking-[-0.02em] sm:text-[1.85rem] sm:leading-[1.32] lg:text-[2.1rem] lg:leading-[1.3]"
    >
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function StaggerList({
  categories,
}: {
  categories: Service["categories"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="space-y-8">
      <h3 className="text-lg font-semibold text-navy-950">
        Our services include
      </h3>
      <div className="grid gap-8 sm:grid-cols-2">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: ci * 0.12 }}
          >
            <h4 className="mb-3 text-[15px] font-semibold text-navy-900">
              {cat.title}
            </h4>
            <ul className="space-y-2">
              {cat.items.map((item, ii) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -8 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.35,
                    delay: ci * 0.12 + ii * 0.04,
                  }}
                  className="flex items-start gap-2.5 text-[13.5px] leading-snug text-navy-600"
                >
                  <span className="mt-[7px] h-[2px] w-3 shrink-0 bg-[#E8B923]" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function ServiceDetail({ service }: { service: Service }) {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-navy-950 pb-16 pt-32 lg:min-h-[58vh] lg:pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/30 to-transparent" />
        <div className="container-wide relative">
          <h1 className="max-w-3xl font-serif text-[clamp(2.25rem,5vw,3.75rem)] font-normal leading-[1.15] tracking-tight text-white">
            {service.tagline}
          </h1>
        </div>
      </section>

      {/* Intro: scroll text + image */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-wide grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <ScrollRevealText text={service.longDescription} />
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-[14px] font-semibold text-[#E8B923] transition hover:text-[#C9A01A]"
            >
              <span className="text-lg leading-none">—</span> Start a Project
            </Link>
          </div>
          <div className="aspect-[4/3] overflow-hidden bg-navy-200">
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-navy-200 to-navy-400">
              {/* <span className="text-xs font-medium uppercase tracking-wider text-navy-500">
                Service image
              </span> */}
              <img
              src={service.image}
              alt={service.image}
              className="h-full w-full object-cover"
            />
            </div>
          </div>
        </div>
      </section>

      {/* Body + lists */}
      <section className="border-t border-navy-100 bg-navy-50/50 py-16 lg:py-24">
        <div className="container-wide grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[15px] leading-[1.8] text-navy-700 sm:text-base">
              {service.stickyIntro} {service.stickyCard}
            </p>
          </div>
          <StaggerList categories={service.categories} />
        </div>
      </section>
    </>
  );
}
