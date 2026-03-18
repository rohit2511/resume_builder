import React from "react";
import GlassCard from "../ui/GlassCard.jsx";
import { education } from "../../data/portfolio.js";

export function Education() {
  const item = education[0];
  return (
    <section
      id="education"
      className="section relative py-20 sm:py-24 lg:py-28"
      aria-label="Education"
    >
      <div className="mx-auto w-[min(1120px,100%-1.75rem)]">
        <p className="font-accent text-xs uppercase tracking-[0.26em] text-[var(--neon-cyan)]">
          Education
        </p>
        <h2 className="mt-2 font-display text-2xl text-[var(--text-primary)] sm:text-3xl">
          Strong foundations in{" "}
          <span className="text-[var(--neon-cyan)]">computer science & engineering</span>.
        </h2>
        <GlassCard className="mt-6 p-5 sm:p-6 lg:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-accent text-[0.7rem] uppercase tracking-[0.24em] text-[var(--text-secondary)]">
                {item.degree}
              </p>
              <p className="mt-2 text-sm text-[var(--text-primary)] sm:text-[0.95rem]">
                {item.institution}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {item.location} · {item.year}
              </p>
            </div>
            <div className="text-right text-xs text-[var(--text-secondary)]">
              <p className="font-accent uppercase tracking-[0.22em] text-[var(--neon-purple)]">
                B.Tech · Information Technology
              </p>
              <p className="mt-1">
                Focus on algorithms, distributed systems, and software engineering foundations.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

export default Education;

