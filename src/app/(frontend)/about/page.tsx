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
import { aboutStats } from "@/lib/team";
import { AnimatedCounter } from "@/components/about/AnimatedCounter";
import { TeamSection } from "@/components/about/TeamSection";
import { ProjectCTA } from "@/components/shared/ProjectCTA";
import { Clients } from "@/components/home/Clients";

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
      <span className="text-navy-950/20">{children}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0 text-navy-950">
        {children}
      </motion.span>
    </span>
  );
}

function ScrollIntro({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.5"],
  });
  const words = text.split(" ");
  return (
    <p
      ref={ref}
      className="max-w-3xl text-[1.35rem] font-medium leading-[1.4] tracking-[-0.015em] sm:text-[1.65rem] lg:text-[1.9rem] lg:leading-[1.35]"
    >
      {words.map((w, i) => {
        const start = i / words.length;
        return (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[start, start + 1 / words.length]}
          >
            {w}
          </Word>
        );
      })}
    </p>
  );
}

const INTRO =
  "Since 2009, we set out to transform solar, electrical, and piping engineering projects in Nigeria by empowering businesses, institutions, industries, and individuals with access to the latest engineering tools, techniques, technology, and knowledge. Bridging the gap between cutting-edge technology and practical application.";

export default function AboutPage() {
  const quoteRef = useRef(null);
  const quoteIn = useInView(quoteRef, { once: true, margin: "-80px" });
  const statsRef = useRef(null);
  const statsIn = useInView(statsRef, { once: true, margin: "-60px" });

  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="container-wide">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl text-[2.25rem] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[3rem] lg:text-[3.5rem]"
          >
            We&apos;re leading the charge in providing innovative solutions to
            complex engineering challenges
          </motion.h1>
        </div>
      </section>

      {/* Scroll intro */}
      <section className="bg-white pb-16 lg:pb-24">
        <div className="container-wide">
          <ScrollIntro text={INTRO} />
          <div className="mt-10 max-w-2xl space-y-5 text-[15px] leading-[1.8] text-navy-600">
            <p>
              Today, Maylight provides a suite of cutting-edge solar, electrical
              and piping engineering solutions for industries across African
              markets. Our approach has helped transform project delivery systems
              across Nigeria, creating an alternative vision for our clients
              while facilitating high-quality experiences across completed
              projects every year.
            </p>
            <p>
              At our core, we are problem-solvers. We thrive on challenges and
              enjoy tackling complex engineering projects that require a creative
              and innovative approach. We are dedicated to delivering quality
              work that exceeds expectations — on time and within budget.
            </p>
          </div>
          <Link
            href="/corporate-governance"
            className="mt-8 inline-flex text-[13px] font-semibold uppercase tracking-[0.12em] text-[#E8B923] transition hover:text-[#C9A01A]"
          >
            Learn more about our corporate governance →
          </Link>
        </div>
      </section>

      {/* Wide image band */}
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden bg-navy-800 lg:h-[100vh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/about-band.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-950/40" />
      </section>

      {/* Quote */}
      <section className="bg-white py-16 lg:py-24" ref={quoteRef}>
        <div className="container-wide max-w-3xl">
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            animate={quoteIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[1.25rem] font-medium leading-[1.55] tracking-tight text-navy-900 sm:text-[1.5rem] lg:text-[1.65rem]">
              “Since our inception, we have believed in pushing the boundaries of
              innovation and delivering solutions that make a positive impact on
              society. We strive to create a culture of excellence, where every
              team member is empowered to bring their unique ideas and
              perspectives to the table. Through collaboration, creativity, and a
              commitment to quality, we aim to exceed our clients’ expectations
              and drive progress towards a brighter future.”
            </p>
            <footer className="mt-8 text-[14px] font-semibold text-navy-500">
              Tunde Adeoti, Founder and CEO, Maylight.
            </footer>
          </motion.blockquote>
        </div>
      </section>

      {/* Animated stats */}
      <section className="border-y border-navy-100 bg-navy-50/50 py-14 lg:py-20">
        <div
          ref={statsRef}
          className="container-wide grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6"
        >
          {aboutStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={statsIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="text-center"
            >
              <p className="text-[2.25rem] font-bold tracking-tight text-navy-950 sm:text-[2.75rem]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.1em] text-navy-500">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team + profile modal */}
      <TeamSection />

      {/* Quality */}
      <section className="bg-[#0a0a1a] py-16 lg:py-20">
        <div className="container-wide max-w-3xl text-center">
          <h2 className="mb-4 text-[1.75rem] font-bold text-white sm:text-[2.15rem]">
            Quality at the heart of every project
          </h2>
          <p className="mb-8 text-[15px] leading-relaxed text-white/60">
            We are committed to delivering high standards of quality, safety and
            reliability in all aspects of our engineering work — from design and
            installation through to handover and support.
          </p>
          <Link
            href="/corporate-governance"
            className="inline-flex text-[13px] font-semibold uppercase tracking-[0.12em] text-[#E8B923]"
          >
            Learn more about how we work →
          </Link>
        </div>
      </section>

      {/* Memberships */}
      <section className="bg-white py-14 lg:py-16">
        <div className="container-wide">
          <p className="mb-8 text-center text-[12px] font-semibold uppercase tracking-[0.16em] text-navy-400">
            Other memberships, awards and recognition
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-center">
            <div>
              <p className="text-[15px] font-semibold text-navy-800">
                British Safety Council Member
              </p>
              <p className="text-[12px] text-navy-400">
                Membership number: S0450781-111620
              </p>
            </div>
            <div className="hidden h-10 w-px bg-navy-200 sm:block" />
            <div>
              <p className="text-[15px] font-semibold text-navy-800">
                Best HSE Compliant Contractor
              </p>
              <p className="text-[12px] text-navy-400">Skyvilla Project</p>
            </div>
            <div className="hidden h-10 w-px bg-navy-200 sm:block" />
            <div>
              <p className="text-[15px] font-semibold text-navy-800">
                200,000 Man Hours
              </p>
              <p className="text-[12px] text-navy-400">
                Without Lost Time Injury
              </p>
            </div>
          </div>
        </div>
      </section>

      <Clients />
      <ProjectCTA />
    </>
  );
}
