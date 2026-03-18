import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import AvatarScene from "../three/AvatarScene.jsx";
import GlowButton from "../ui/GlowButton.jsx";
import { profile } from "../../data/portfolio.js";

const heroTheme = {
  glowA: "rgba(0,255,200,0.2)",
  glowB: "rgba(46,168,255,0.16)",
  panel: "radial-gradient(circle at 80% 0%, rgba(0,255,200,0.16), rgba(6,26,28,0.96) 52%, rgba(4,16,19,0.98))"
};

export function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="section relative flex min-h-screen items-center justify-center overflow-hidden pt-28 sm:pt-32"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-80 transition-all duration-300"
        style={{
          background: `radial-gradient(circle at top, ${heroTheme.glowA}, transparent 60%), radial-gradient(circle at 80% 20%, ${heroTheme.glowB}, transparent 60%)`
        }}
      />
      <div className="relative z-10 mx-auto flex w-[min(1120px,100%-1.75rem)] flex-col gap-10 lg:flex-row lg:items-stretch">
        <div className="flex-1 space-y-7 lg:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-3 rounded-full border border-[rgba(0,245,255,0.3)] bg-[rgba(5,5,16,0.9)] px-3 py-1 text-[0.6rem] font-accent uppercase tracking-[0.26em] text-[var(--text-secondary)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_8px_rgba(0,245,255,0.9)]" />
            <span className="hidden xs:inline">12+ years · Cloud · DevOps · Data Platforms</span>
            <span className="xs:hidden">Cloud · DevOps · Data</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p className="font-accent text-xs uppercase tracking-[0.32em] text-[var(--neon-cyan)]">
              Rohit Soni
            </p>
            <h1 className="mt-2 font-display text-4xl leading-tight text-[var(--text-primary)] xs:text-5xl sm:text-6xl md:text-7xl">
              <span className="block text-[var(--neon-cyan)] drop-shadow-[0_0_25px_rgba(0,245,255,0.9)]">
                ROHIT
              </span>
              <span className="block text-[var(--neon-purple)] drop-shadow-[0_0_22px_rgba(123,47,255,0.9)]">
                SONI
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <motion.p
              className="inline-flex items-center gap-2 font-accent text-xs uppercase tracking-[0.26em] text-[var(--text-secondary)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 0.4,
                duration: 0.7
              }}
            >
              <span className="h-[1px] w-6 bg-gradient-to-r from-[var(--neon-cyan)] via-[var(--neon-purple)] to-transparent" />
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: "auto" }}
                className="whitespace-nowrap"
              >
                Senior Software Engineer · Cloud & DevOps
              </motion.span>
            </motion.p>

            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.9rem]">
              {profile.tagline}. {profile.summary.split("\n")[0].trim()}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <GlowButton
              className="cursor-hover"
              onClick={() => scrollTo("projects")}
              aria-label="View my work"
            >
              View My Work
            </GlowButton>
            <GlowButton
              className="cursor-hover"
              variant="outline"
              onClick={() => {
                const link = document.createElement("a");
                link.href = "/resume.pdf";
                link.download = "Rohit_Soni_Resume.pdf";
                link.click();
              }}
              aria-label="Download resume"
            >
              Download Resume
            </GlowButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center gap-4 text-xs text-[var(--text-secondary)]"
          >
            <div className="flex items-center gap-2">
              <motion.a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="cursor-hover inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(0,245,255,0.5)] bg-[rgba(5,5,16,0.95)] text-[var(--neon-cyan)]"
                aria-label="Open LinkedIn profile"
                whileHover={{ y: -3, boxShadow: "0 0 18px rgba(0,245,255,0.9)" }}
              >
                <Linkedin size={16} />
              </motion.a>
              <motion.a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="cursor-hover inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(123,47,255,0.6)] bg-[rgba(5,5,16,0.95)] text-[var(--neon-purple)]"
                aria-label="Open GitHub profile"
                whileHover={{ y: -3, boxShadow: "0 0 18px rgba(123,47,255,0.9)" }}
              >
                <Github size={16} />
              </motion.a>
            </div>
            <div className="text-[0.7rem]">
              <p className="font-accent uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                Based in {profile.location}
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="relative flex min-h-[360px] flex-1 items-stretch lg:min-h-[560px]"
        >
          <div className="relative flex h-full w-full items-stretch overflow-visible">
            <div
              className="pointer-events-none absolute inset-0 rounded-[50%] opacity-80 blur-2xl"
              style={{ background: heroTheme.panel }}
            />
            <AvatarScene onAboutClick={() => scrollTo("about")} />
          </div>
        </motion.div>
      </div>

      <motion.button
        className="cursor-hover absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center text-[0.65rem] font-accent uppercase tracking-[0.28em] text-[var(--text-secondary)]"
        onClick={() => scrollTo("about")}
        aria-label="Scroll to About section"
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 0.8, y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
      >
        <span>Scroll</span>
        <span className="mt-1 h-7 w-[1px] bg-gradient-to-b from-[var(--neon-cyan)] via-[var(--neon-purple)] to-transparent" />
      </motion.button>
    </section>
  );
}

export default Hero;

