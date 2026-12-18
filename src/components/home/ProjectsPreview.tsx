"use client";

import Link from "next/link";
import { useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { projects } from "@/lib/data";

const projectImages = [
  "/images/project-1.jpg",
  "/images/project-2.jpg",
  "/images/project-3.jpg",
  "/images/project-4.jpg",
  "/images/solar/install-roof.jpg",
  "/images/electrical/battery-wall.jpg",
];

export function ProjectsPreview() {
  const [active, setActive] = useState(false);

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
      className="relative bg-navy-50 py-[4.5rem] lg:py-24"
      onMouseMove={onMove}
      onMouseLeave={() => setActive(false)}
    >
      {/* Cursor only while a card is hovered */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[60] flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#E8B923] text-[10px] font-bold uppercase tracking-wider text-white"
        style={{
          left: cursorX,
          top: cursorY,
        }}
        animate={{
          opacity: active ? 1 : 0,
          scale: active ? 1 : 0.3,
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      >
        View
      </motion.div>

      <div className="container-wide">
        <div className="mb-12 text-center">
          <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#E8B923]">
            Our Work
          </p>
          <h2 className="text-[2rem] font-bold tracking-tight text-navy-950 sm:text-[2.5rem]">
            Completed and On-going Projects
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {projects.slice(0, 3).map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              onMouseEnter={() => setActive(true)}
              onMouseLeave={() => setActive(false)}
              className="group"
            >
              <Link
                href={`/projects/${project.slug}`}
                className={`block ${active ? "cursor-none" : ""}`}
              >
                <div className="relative mb-5 overflow-hidden border-b-[5px] border-[#E8B923]">
                  <div className="aspect-[4/3] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={projectImages[i % projectImages.length]}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-navy-950/0 transition-colors duration-400 group-hover:bg-navy-950/15" />
                </div>

                <h3 className="mb-3 min-h-[4.25rem] text-[1.05rem] font-semibold leading-snug text-navy-950 line-clamp-3 sm:text-lg">
                  {project.title}
                </h3>

                <div className="flex items-center gap-2 text-[14px] font-medium text-navy-700">
                  <span>Read more</span>
                  <svg
                    width="16"
                    height="11"
                    viewBox="0 0 18 12"
                    fill="none"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path
                      d="M1 6h16M12 1l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
