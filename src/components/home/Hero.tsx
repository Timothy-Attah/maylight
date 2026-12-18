"use client";

import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const words = ["Solar", "Electrical", "Piping"];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-[#060612] pb-14 pt-24 lg:justify-center lg:pb-16 lg:pt-0">
      {/* Client photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#060612]/95 via-[#060612]/80 to-[#060612]/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#060612]/85 via-transparent to-[#060612]/35" />

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 lg:px-10 pt-[120px]">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-8">
          <div className="max-w-[820px]">
            <h1 className="font-serif text-[clamp(2.75rem,5.8vw,4.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white">
              <span className="relative inline-block overflow-hidden align-bottom">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[index]}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-110%", opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block"
                  >
                    {words[index]}
                  </motion.span>
                </AnimatePresence>
              </span>{" "}
              engineering
              <br />
              solutions that exceed
              <br />
              expectations.
            </h1>
          </div>

          <div className="hidden lg:flex lg:items-center lg:justify-end lg:pr-4">
            <a
              href="https://www.youtube.com/watch?v=UbsNnU8mVMM"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-[76px] w-[76px] items-center justify-center rounded-full border border-white/35 transition hover:border-white hover:bg-white/5"
              aria-label="Play video"
            >
              <Play className="h-6 w-6 fill-white text-white transition group-hover:scale-110" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 sm:mt-16 sm:flex-row sm:items-end sm:justify-between lg:mt-20">
          <p className="max-w-[380px] text-[14px] leading-[1.7] text-white/65 sm:text-[15px]">
            We are Solar, Electrical and Plumbing (SEP) contractors driven by
            the goal to improve the world we live in through solutions that
            enhance the efficiency, safety, and sustainability of our
            environment.
          </p>
          <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">
            Maylight Electrical Power Limited
          </p>
        </div>
      </div>
    </section>
  );
}
