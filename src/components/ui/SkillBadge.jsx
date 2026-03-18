import React from "react";
import { motion } from "framer-motion";

export function SkillBadge({ label }) {
  return (
    <motion.span
      className="cursor-hover inline-flex items-center rounded-full border border-[rgba(0,245,255,0.3)] bg-[rgba(10,10,31,0.9)] px-3 py-1 text-xs text-[var(--text-secondary)] shadow-[0_0_14px_rgba(0,245,255,0.25)]"
      whileHover={{
        scale: 1.08,
        boxShadow: "0 0 18px rgba(0,245,255,0.8)",
        backgroundColor: "rgba(13,13,43,0.95)"
      }}
      transition={{ type: "spring", stiffness: 260, damping: 16 }}
    >
      <span className="mr-1 h-1.5 w-1.5 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_8px_rgba(0,245,255,0.9)]" />
      {label}
    </motion.span>
  );
}

export default SkillBadge;

