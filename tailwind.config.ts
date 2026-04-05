import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0e1a",
        "card-bg": "#131830",
        "card-border": "#1e2a4a",
        accent: "#2dd4bf",
        "accent-hover": "#14b8a6",
        "accent-gold": "#f0c674",
        foreground: "#e2e8f0",
        muted: "#94a3b8",
      },
      fontFamily: {
        sans: ['"Noto Sans TC"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
