import React from "react";
import { motion } from "framer-motion";
import GlowButton from "../ui/GlowButton.jsx";

export function ResumeDownload() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Rohit_Soni_Resume.pdf";
    link.click();
  };

  return (
    <section
      id="resume"
      className="section relative py-16 sm:py-20"
      aria-label="Resume download"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[rgba(0,245,255,0.14)] via-[rgba(123,47,255,0.18)] to-[rgba(0,255,136,0.16)] opacity-70" />
      <div className="mx-auto w-[min(1120px,100%-1.75rem)]">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="glass-card flex flex-col items-start justify-between gap-6 p-5 sm:flex-row sm:items-center sm:p-7"
        >
          <div>
            <p className="font-accent text-xs uppercase tracking-[0.26em] text-[var(--neon-cyan)]">
              Resume
            </p>
            <h2 className="mt-2 font-display text-xl text-[var(--text-primary)] sm:text-2xl">
              Download a concise view of{" "}
              <span className="text-[var(--neon-cyan)]">12+ years of engineering impact</span>.
            </h2>
            <p className="mt-2 max-w-xl text-xs text-[var(--text-secondary)] sm:text-[0.8rem]">
              Includes experience across CGI, Cigna, Wipro, and large-scale data platforms, with
              details on Airflow, Elasticsearch, Kubernetes, and ML-powered automation.
            </p>
          </div>
          <GlowButton
            className="cursor-hover whitespace-nowrap"
            onClick={handleDownload}
            aria-label="Download resume PDF"
          >
            Download PDF
          </GlowButton>
        </motion.div>
      </div>
    </section>
  );
}

export default ResumeDownload;

