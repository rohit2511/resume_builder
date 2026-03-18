import React from "react";
import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard.jsx";
import SkillBadge from "../ui/SkillBadge.jsx";
import { skills } from "../../data/portfolio.js";

export function Skills() {
  return (
    <section
      id="skills"
      className="section relative py-20 sm:py-24 lg:py-28"
      aria-label="Skills and technology stack"
    >
      <div className="mx-auto w-[min(1120px,100%-1.75rem)]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-accent text-xs uppercase tracking-[0.26em] text-[var(--neon-cyan)]">
              Skills
            </p>
            <h2 className="mt-2 font-display text-2xl text-[var(--text-primary)] sm:text-3xl">
              End-to-end platform engineering{" "}
              <span className="text-[var(--neon-cyan)]">from data to DevOps</span>.
            </h2>
          </div>
          <p className="max-w-md text-xs text-[var(--text-secondary)] sm:text-[0.8rem]">
            Languages, frameworks, data stores, and cloud-native tooling used to build resilient,
            observable systems in production.
          </p>
        </div>

        <GlassCard className="mt-8 p-5 sm:p-6 lg:p-7">
          <div className="grid gap-6 md:grid-cols-2">
            {skills.map((group, idx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <h3 className="font-accent text-[0.7rem] uppercase tracking-[0.24em] text-[var(--text-secondary)]">
                  <span className="mr-2 inline-block h-[1px] w-6 align-middle bg-gradient-to-r from-[var(--neon-cyan)] via-[var(--neon-purple)] to-transparent" />
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.25, delay: 0.05 * i }}
                    >
                      <SkillBadge label={item} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

export default Skills;

