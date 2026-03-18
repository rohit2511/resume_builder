/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Orbitron", "system-ui", "sans-serif"],
        body: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      colors: {
        "bg-primary": "#050510",
        "bg-secondary": "#0a0a1f",
        "bg-card": "#0d0d2b",
        "neon-cyan": "#00f5ff",
        "neon-purple": "#7b2fff",
        "neon-green": "#00ff88",
        "text-primary": "#e8eaf6",
        "text-secondary": "#9e9eb8"
      },
      boxShadow: {
        "neon-cyan": "0 0 20px rgba(0,245,255,0.5)",
        "neon-purple": "0 0 20px rgba(123,47,255,0.5)"
      },
      screens: {
        xs: "480px"
      }
    }
  },
  plugins: []
};

