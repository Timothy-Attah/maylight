"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ProjectDetail } from "@/lib/projects";

export function ProjectsGrid({ projects }: { projects: ProjectDetail[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="container-wide">
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition ${
                filter === cat
                  ? "bg-navy-950 text-white"
                  : "bg-navy-100 text-navy-600 hover:bg-navy-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block overflow-hidden"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy-200">
                    {project.coverUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.coverUrl}
                        alt={project.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-navy-300 via-navy-500 to-navy-700 transition-transform duration-700 group-hover:scale-105" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-navy-800 backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="pt-4">
                    <p className="mb-1 text-[12px] text-navy-400">
                      {project.location} · {project.startDate}
                    </p>
                    <h2 className="line-clamp-2 text-[15px] font-semibold leading-snug text-navy-950 transition group-hover:text-navy-700 sm:text-base">
                      {project.title}
                    </h2>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#E8B923]">
                      Read more
                      <span className="transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-navy-500">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
