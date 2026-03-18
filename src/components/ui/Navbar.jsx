import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" }
];

export function Navbar() {
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const ids = ["hero", ...sections.map((s) => s.id)];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="pointer-events-none flex justify-center">
        <nav className="pointer-events-auto mt-4 flex w-[min(1120px,100%-1.75rem)] items-center justify-between rounded-full border border-[rgba(0,245,255,0.22)] bg-[rgba(5,5,16,0.82)] px-4 py-2 shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          <button
            className="cursor-hover flex items-center gap-2"
            aria-label="Scroll to top"
            onClick={() => scrollTo("hero")}
          >
            <div className="neon-ring flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(0,245,255,0.55)] bg-[radial-gradient(circle_at_30%_20%,#00f5ff55,#050510)] font-display text-sm font-bold text-[var(--neon-cyan)]">
              RS
            </div>
            <div className="hidden flex-col leading-tight sm:flex">
              <span className="font-accent text-[0.68rem] uppercase tracking-[0.26em] text-[var(--text-secondary)]">
                Rohit Soni
              </span>
              <span className="font-display text-xs text-[var(--text-primary)]">
                Senior Software Engineer
              </span>
            </div>
          </button>

          <div className="hidden items-center gap-6 md:flex">
            <ul className="flex items-center gap-3 text-[0.7rem] font-accent uppercase tracking-[0.22em] text-[var(--text-secondary)]">
              {sections.map((s) => (
                <li key={s.id}>
                  <button
                    className={`cursor-hover relative px-2 py-1 transition-colors ${
                      active === s.id
                        ? "text-[var(--neon-cyan)]"
                        : "hover:text-[var(--neon-cyan)]"
                    }`}
                    onClick={() => scrollTo(s.id)}
                    aria-label={`Go to ${s.label}`}
                  >
                    {s.label}
                    {active === s.id && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-x-1 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[var(--neon-cyan)] via-[var(--neon-purple)] to-[var(--neon-green)]"
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <button
            className="cursor-hover inline-flex items-center justify-center rounded-full border border-[rgba(0,245,255,0.5)] bg-[rgba(5,5,16,0.95)] p-2 text-[var(--neon-cyan)] md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </div>

      {open && (
        <div className="mt-2 w-full border-b border-[rgba(0,245,255,0.25)] bg-[rgba(5,5,16,0.97)] px-6 py-4 pb-6 shadow-[0_12px_40px_rgba(0,0,0,0.9)] backdrop-blur-xl md:hidden">
          <ul className="space-y-3 text-[0.75rem] font-accent uppercase tracking-[0.22em] text-[var(--text-secondary)]">
            {sections.map((s) => (
              <li key={s.id}>
                <button
                  className={`cursor-hover w-full rounded-full px-2 py-2 text-left ${
                    active === s.id
                      ? "bg-[rgba(0,245,255,0.16)] text-[var(--neon-cyan)]"
                      : "hover:bg-[rgba(0,245,255,0.08)] hover:text-[var(--neon-cyan)]"
                  }`}
                  onClick={() => scrollTo(s.id)}
                  aria-label={`Go to ${s.label}`}
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;

