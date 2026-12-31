import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: "#137A6E",
          dark: "#1E7268",
          light: "#E3F4F0",
          field: "#137A6E",
        },
        sun: { DEFAULT: "#FFC93C", dark: "#FFB400" },
        body: "#374151",
        navy: {
          DEFAULT: "#0E1F3D",
          mid: "#162C52",
        },
        charcoal: "#1C2B3A",
        offwhite: "#F8F9FA",
        warmgray: "#56616F",
      },
      borderColor: {
        subtle: "rgba(0,0,0,0.08)",
        "subtle-dark": "rgba(255,255,255,0.10)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      borderWidth: {
        hair: "0.5px",
      },
      maxWidth: {
        container: "72rem", // max-w-6xl equivalent token
      },
      letterSpacing: {
        tightish: "-0.01em",
        tighter2: "-0.02em",
      },
      fontSize: {
        hero: ["3.5rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        display: ["clamp(2rem,5vw,3.4rem)", { lineHeight: "1.06", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.75rem,3.5vw,2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        stat: ["2.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      boxShadow: {
        card: "none",
        "card-hover": "0 0 0 2px #137A6E",
        nav: "0 1px 0 rgba(0,0,0,0.04), 0 8px 24px rgba(14,31,61,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
