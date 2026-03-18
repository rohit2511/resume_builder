import React from "react";
import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard.jsx";
import TimelineItem from "../ui/TimelineItem.jsx";
import { experience } from "../../data/portfolio.js";

export function Experience() {
  return (
    <section
      id="experience"
      className="section relative py-20 sm:py-24 lg:py-28"
      aria-label="Work experience"
    >
      <div className="mx-auto w-[min(1120px,100%-1.75rem)]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-accent text-xs uppercase tracking-[0.26em] text-[var(--neon-cyan)]">
              Experience
            </p>
            <h2 className="mt-2 font-display text-2xl text-[var(--text-primary)] sm:text-3xl">
              Delivering impact for{" "}
              <span className="text-[var(--neon-cyan)]">healthcare & infrastructure leaders</span>.
            </h2>
          </div>
          <p className="max-w-md text-xs text-[var(--text-secondary)] sm:text-[0.8rem]">
            From ETL automation and ML-powered metadata to Kubernetes-based orchestration and
            enterprise search, each role deepened platform ownership.
          </p>
        </div>

        <GlassCard className="mt-8 p-5 sm:p-6 lg:p-7">
          <div className="space-y-10">
            {experience.map((item, idx) => (
              <TimelineItem
                key={`${item.company}-${item.period}`}
                item={item}
                index={idx}
                align={idx % 2 === 0 ? "left" : "right"}
              />
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

export default Experience;

