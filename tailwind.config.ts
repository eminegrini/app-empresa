import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#071011",
        surface: "#0b1718",
        navy: "#0a1f2e",
        cobalt: "#3b82f6",
        line: "rgba(222, 255, 248, 0.12)",
        mint: "#39e6c1",
        amber: "#f4b860"
      },
      boxShadow: {
        glow: "0 0 48px rgba(57, 230, 193, 0.18)",
        amber: "0 0 44px rgba(244, 184, 96, 0.16)"
      },
      backgroundImage: {
        "radial-grid": "radial-gradient(circle at 1px 1px, rgba(222,255,248,.12) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
