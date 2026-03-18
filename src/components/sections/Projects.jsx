import React from "react";
import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard.jsx";
import { projects } from "../../data/portfolio.js";

export function Projects() {
  return (
    <section
      id="projects"
      className="section relative py-20 sm:py-24 lg:py-28"
      aria-label="Highlighted projects"
    >
      <div className="mx-auto w-[min(1120px,100%-1.75rem)]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-accent text-xs uppercase tracking-[0.26em] text-[var(--neon-cyan)]">
              Projects
            </p>
            <h2 className="mt-2 font-display text-2xl text-[var(--text-primary)] sm:text-3xl">
              Systems that turn{" "}
              <span className="text-[var(--neon-cyan)]">complexity into reliability</span>.
            </h2>
          </div>
          <p className="max-w-md text-xs text-[var(--text-secondary)] sm:text-[0.8rem]">
            A selection of real, production-grade platforms delivered across metadata governance,
            orchestration, semantic search, and infrastructure automation.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <GlassCard className="flex h-full flex-col p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-2xl leading-none">{project.icon}</p>
                    <h3 className="mt-2 font-display text-lg text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                  </div>
                  <span className="cursor-hover inline-flex items-center rounded-full border border-[rgba(0,245,255,0.35)] bg-[rgba(5,5,16,0.9)] px-2 py-1 text-[0.65rem] font-accent uppercase tracking-[0.2em] text-[var(--neon-cyan)]">
                    {project.highlight}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[0.8rem]">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="cursor-hover inline-flex items-center rounded-full border border-[rgba(0,245,255,0.3)] bg-[rgba(10,10,31,0.95)] px-2 py-0.5 text-[0.65rem] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

