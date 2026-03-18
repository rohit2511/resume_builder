import React from "react";
import { motion } from "framer-motion";

export function TimelineItem({ item, align = "left", index }) {
  const isLeft = align === "left";

  return (
    <div className="relative flex w-full items-stretch gap-6 md:gap-10">
      <div className={`hidden flex-1 md:block ${isLeft ? "order-1" : "order-2"}`} />

      <div className="relative z-10 flex flex-1 flex-col md:flex-[1.6]">
        <motion.div
          initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
          className="glass-card p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-accent text-xs uppercase tracking-[0.18em] text-[var(--neon-cyan)]">
                {item.company}
                {item.client ? ` · ${item.client}` : ""}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[var(--text-primary)]">
                {item.role}
              </h3>
            </div>
            <div className="text-right text-xs text-[var(--text-secondary)]">
              <p className="font-accent uppercase tracking-[0.16em]">{item.period}</p>
              <p className="mt-1 text-[0.7rem] opacity-80">{item.location}</p>
            </div>
          </div>

          <ul className="mt-4 space-y-2 text-xs text-[var(--text-secondary)] sm:text-sm">
            {item.highlights.map((h, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--neon-purple)] shadow-[0_0_8px_rgba(123,47,255,0.9)]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="relative flex flex-col items-center">
        <div className="h-full w-px bg-gradient-to-b from-[var(--neon-cyan)]/80 via-[var(--neon-purple)]/60 to-transparent" />
        <div className="absolute -left-[7px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_14px_rgba(0,245,255,0.9)] md:left-1/2 md:-translate-x-1/2" />
      </div>
    </div>
  );
}

export default TimelineItem;

