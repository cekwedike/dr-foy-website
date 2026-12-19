import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        // Archivo carries the titles (condensed) and the body (normal width).
        sans: ["var(--font-archivo)", "'Helvetica Neue'", "Arial", "sans-serif"],
        // Instrument Serif is the voice: subtitles, quotes, asides.
        serif: ["var(--font-instrument)", "Georgia", "serif"],
        // Dr. Foy's signature wordmark. Never restyle or replace it.
        wordmark: ["var(--font-wordmark)", "cursive"]
      },
      transitionTimingFunction: {
        cut: "cubic-bezier(0.76, 0, 0.24, 1)",
        settle: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }
  },
  plugins: []
};

export default config;
