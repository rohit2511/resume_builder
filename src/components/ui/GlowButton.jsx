import React from "react";
import { motion } from "framer-motion";

export function GlowButton({ children, variant = "primary", className = "", ...props }) {
  const base =
    "relative inline-flex items-center justify-center rounded-full px-6 py-2 text-sm font-medium font-accent uppercase tracking-[0.18em] overflow-hidden border transition-colors cursor-pointer cursor-hover";

  const variants = {
    primary:
      "border-[rgba(0,245,255,0.6)] bg-[radial-gradient(circle_at_top,_#00f5ff33,_#0a0a1f_60%)] text-[var(--text-primary)]",
    outline:
      "border-[rgba(123,47,255,0.6)] bg-[radial-gradient(circle_at_top,_#7b2fff22,_#050510_70%)] text-[var(--text-secondary)]"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(0,245,255,0.8)" }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(0,245,255,0.3),transparent_55%)] opacity-60 mix-blend-screen" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

export default GlowButton;

