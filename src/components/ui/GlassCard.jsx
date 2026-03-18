import React from "react";
import { motion } from "framer-motion";

export function GlassCard({ children, className = "", hover = true }) {
  return (
    <motion.div
      className={`glass-card scan-border ${className}`}
      {...(hover && {
        whileHover: { y: -6, boxShadow: "0 0 24px rgba(0,245,255,0.6)" },
        transition: { type: "spring", stiffness: 220, damping: 18 }
      })}
    >
      {children}
    </motion.div>
  );
}

export default GlassCard;

