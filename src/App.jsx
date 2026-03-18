import React, { useEffect, useState } from "react";
import Navbar from "./components/ui/Navbar.jsx";
import CustomCursor from "./components/ui/CustomCursor.jsx";
import Hero from "./components/sections/Hero.jsx";
import About from "./components/sections/About.jsx";
import Skills from "./components/sections/Skills.jsx";
import Experience from "./components/sections/Experience.jsx";
import Projects from "./components/sections/Projects.jsx";
import Education from "./components/sections/Education.jsx";
import ResumeDownload from "./components/sections/ResumeDownload.jsx";
import Contact from "./components/sections/Contact.jsx";

function App() {
  const [loaded, setLoaded] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setLoaded(true), 1200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (window.location.pathname !== "/") {
      setNotFound(true);
    }
  }, []);

  if (!loaded) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#050510]">
        <div className="loader-pulse neon-ring flex h-20 w-20 items-center justify-center rounded-full border border-[rgba(0,245,255,0.6)] bg-[rgba(5,5,16,0.96)]">
          <span className="font-display text-xl tracking-[0.35em] text-[var(--neon-cyan)]">
            RS
          </span>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#050510] text-center text-[var(--text-primary)]">
        <div className="glitch font-display text-4xl sm:text-5xl" data-text="404 · SIGNAL LOST">
          404 · SIGNAL LOST
        </div>
        <p className="mt-4 max-w-md text-xs text-[var(--text-secondary)] sm:text-sm">
          The route you tried to reach is not wired into this single-page portfolio. Returning to the
          main console restores link with Rohit&apos;s profile.
        </p>
        <button
          className="mt-6 cursor-hover rounded-full border border-[rgba(0,245,255,0.6)] bg-[rgba(5,5,16,0.96)] px-5 py-2 text-xs font-accent uppercase tracking-[0.24em] text-[var(--neon-cyan)] shadow-[0_0_18px_rgba(0,245,255,0.8)]"
          onClick={() => {
            window.history.pushState({}, "", "/");
            window.location.reload();
          }}
          aria-label="Back to home"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div
      className="theme-shell hide-native-cursor min-h-screen text-[var(--text-primary)]"
      data-theme="data"
    >
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <ResumeDownload />
        <Contact />
      </main>
      <footer className="border-t border-[rgba(0,245,255,0.18)] bg-[rgba(5,5,16,0.96)] py-4 text-center text-[0.7rem] text-[var(--text-secondary)]">
        <p className="font-accent uppercase tracking-[0.22em]">
          © {new Date().getFullYear()} Rohit Soni · Built with React, Three.js & Tailwind CSS
        </p>
      </footer>
    </div>
  );
}

export default App;

