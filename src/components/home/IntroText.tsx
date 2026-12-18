"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

const TEXT =
  "We provide solar, electrical, and piping engineering services, as well as design, develop and implement innovative, cost-effective, and sustainable solutions that address complex engineering challenges in various industries.";

const words = TEXT.split(" ");

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);

  return (
    <span className="relative mr-[0.28em] inline-block">
      {/* Gray base always visible */}
      <span className="text-navy-950/20">{children}</span>
      {/* Black fill reveals on scroll */}
      <motion.span
        style={{ opacity }}
        className="absolute left-0 top-0 text-navy-950"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function IntroText() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-white py-20 lg:py-28"
    >
      {/* Background image placeholder (blueprint / technical drawing) */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-y-0 right-0 w-full bg-gradient-to-l from-navy-100/80 via-white/40 to-white lg:w-[55%]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 50%, rgba(15,23,42,0.04) 0%, transparent 55%)",
          }}
        />
        {/* Fake blueprint grid */}
        <div
          className="absolute inset-y-[10%] right-0 hidden w-[48%] opacity-[0.12] lg:block"
          style={{
            backgroundImage: `
              linear-gradient(rgba(15,23,42,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(15,23,42,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute bottom-[18%] right-[8%] hidden text-[11px] font-bold uppercase tracking-[0.2em] text-navy lg:block">
          Maylight · Solar | Electrical | Piping
        </div>
      </div>

      <div className="container-wide relative">
        <p className="max-w-[780px] text-[1.65rem] font-medium leading-[1.35] tracking-[-0.02em] sm:text-[2rem] sm:leading-[1.32] lg:text-[2.35rem] lg:leading-[1.3]">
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
      </div>
    </section>
  );
}
