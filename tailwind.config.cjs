/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-archivo)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
        logo: ["var(--font-playfair)", "Georgia", "serif"],
      },
      fontSize: {
        "clamp-hero": "clamp(2.9rem, 6.6vw, 5.75rem)",
        "clamp-section": "clamp(2.1rem, 5vw, 3.75rem)",
        "clamp-quote": "clamp(1.2rem, 2.2vw, 1.75rem)",
        "clamp-title": "clamp(1.3rem, 2.5vw, 1.7rem)",
        "clamp-subtitle": "clamp(1.05rem, 1.6vw, 1.25rem)",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["light", "forest"],
  },
};
