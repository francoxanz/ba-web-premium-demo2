import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        carbon: "#12110f",
        ink: "#1f1d1a",
        concrete: "#8b8780",
        stone: "#d7cbb8",
        warm: "#f5f0e8",
        copper: "#a97c50",
        graphite: "#2c2a27"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 28px 80px rgba(18, 17, 15, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
