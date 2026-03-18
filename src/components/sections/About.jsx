import React from "react";
import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard.jsx";
import { achievements, profile } from "../../data/portfolio.js";

export function About() {
  return (
    <section
      id="about"
      className="section relative py-20 sm:py-24 lg:py-28"
      aria-label="About Rohit Soni"
    >
      <div className="absolute inset-0 -z-10 starfield opacity-80" />
      <div className="mx-auto flex w-[min(1120px,100%-1.75rem)] flex-col gap-8 lg:flex-row">
        <div className="flex-1 space-y-5">
          <p className="font-accent text-xs uppercase tracking-[0.26em] text-[var(--neon-cyan)]">
            About
          </p>
          <h2 className="font-display text-2xl text-[var(--text-primary)] sm:text-3xl">
            Building reliable, scalable systems for{" "}
            <span className="text-[var(--neon-cyan)]">petabyte-scale data</span>.
          </h2>
          <GlassCard className="mt-3 p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.92rem]">
              {profile.summary}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center rounded-full border border-[rgba(0,245,255,0.3)] bg-[rgba(10,10,31,0.9)] px-3 py-1 font-accent uppercase tracking-[0.2em]">
                <span className="mr-2 text-lg leading-none">📍</span>
                {profile.location}
              </span>
              <span className="font-accent text-[0.7rem] uppercase tracking-[0.22em] text-[var(--neon-purple)]">
                Fortune 500 clients · Healthcare · Infrastructure
              </span>
            </div>
          </GlassCard>
        </div>

        <div className="flex-1">
          <GlassCard className="h-full p-5 sm:p-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {achievements.map((a, idx) => (
                <motion.div
                  key={a.title}
                  className="rounded-xl border border-[rgba(0,245,255,0.18)] bg-[rgba(5,5,16,0.92)] p-3 sm:p-4"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                >
                  <p className="font-accent text-[0.64rem] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                    {a.title}
                  </p>
                  <p className="mt-1 font-display text-2xl text-[var(--neon-cyan)]">{a.metric}</p>
                  <p className="mt-1 text-[0.7rem] text-[var(--text-secondary)]">{a.label}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-5 border-t border-[rgba(0,245,255,0.2)] pt-4 text-[0.72rem] text-[var(--text-secondary)]">
              <p className="font-accent uppercase tracking-[0.22em] text-[var(--neon-cyan)]">
                Engineering Focus
              </p>
              <p className="mt-2">
                Cloud-native architectures, workflow orchestration with Airflow, semantic search with
                Elasticsearch, and infrastructure automation using Kubernetes and Ansible.
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

export default About;

