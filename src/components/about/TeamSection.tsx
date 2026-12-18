"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { teamMembers, type TeamMember } from "@/lib/team";

export function TeamSection() {
  const [active, setActive] = useState<TeamMember | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const spring = { damping: 22, stiffness: 350, mass: 0.35 };
  const cursorX = useSpring(mouseX, spring);
  const cursorY = useSpring(mouseY, spring);

  const onModalMove = useCallback(
    (e: React.MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    },
    [mouseX, mouseY],
  );

  // Wheel anywhere on the modal scrolls the bio panel
  const onWheel = useCallback((e: React.WheelEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop += e.deltaY;
  }, []);

  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <section className="bg-white py-16 lg:py-24">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 className="mb-5 text-[2rem] font-bold tracking-tight text-navy-950 sm:text-[2.5rem]">
                  Meet The Team
                </h2>
                <p className="max-w-sm text-[15px] leading-[1.75] text-navy-600">
                  Our team of highly skilled engineers has extensive experience
                  in designing, installing, and maintaining solar, electrical
                  and piping systems for a variety of industries, including
                  healthcare, real estate development, banking, retail, and oil
                  and gas, just to mention a few.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {teamMembers.map((member, i) => (
                  <motion.button
                    key={member.id}
                    type="button"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    onClick={() => setActive(member)}
                    className="group cursor-pointer text-left"
                  >
                    <div className="relative mb-4 aspect-[3/4] overflow-hidden bg-navy-200">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/team/team.png"
                        alt={member.name}
                        className="absolute inset-0 h-full w-full object-cover object-top grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                      />
                    </div>
                    <h3 className="text-[16px] font-semibold text-navy-950">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-[14px] text-navy-700">
                      {member.role}
                    </p>
                    <p className="text-[13px] text-navy-500">
                      {member.department}
                    </p>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[100] cursor-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onMouseMove={onModalMove}
            onWheel={onWheel}
          >
            {/* Clickable custom close cursor (above everything) */}
            <motion.button
              type="button"
              aria-label="Close profile"
              onClick={() => setActive(null)}
              className="fixed z-[120] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-none items-center justify-center rounded-full border border-navy-300/80 bg-white/95 text-navy-700 shadow-lg backdrop-blur-sm"
              style={{ left: cursorX, top: cursorY }}
            >
              <span className="text-xl leading-none">×</span>
            </motion.button>

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="team-modal-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full bg-white"
            >
              <div className="grid h-full w-full grid-cols-1 md:grid-cols-2">
                {/* LEFT — scrollable bio (scrollbar hidden) */}
                <div
                  ref={scrollRef}
                  className="order-2 overflow-y-auto scrollbar-none md:order-1"
                >
                  <div className="mx-auto max-w-xl px-8 py-12 sm:px-12 lg:px-16 lg:py-16">
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12 }}
                      className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63946]"
                    >
                      {active.department}
                    </motion.p>
                    <motion.h3
                      id="team-modal-title"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.16 }}
                      className="mt-2 text-2xl font-bold text-navy-950 sm:text-3xl"
                    >
                      {active.name}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="mt-1 text-[15px] text-navy-500"
                    >
                      {active.role}
                    </motion.p>

                    <div className="mt-8 space-y-4 pb-16">
                      {active.bio.map((para, i) => (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.22 + i * 0.06,
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="text-[15px] leading-[1.75] text-navy-700"
                        >
                          {para}
                        </motion.p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* RIGHT — sticky photo; wheel still scrolls bio via parent onWheel */}
                <div className="order-1 relative md:order-2 md:h-screen md:overflow-hidden">
                  <div className="relative h-[45vh] w-full bg-navy-200 md:h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/team/team.png"
                      alt={active.name}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                    {/* <span className="absolute bottom-6 left-6 text-[11px] font-medium uppercase tracking-wider text-white/70"/>
                  </div> */}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
