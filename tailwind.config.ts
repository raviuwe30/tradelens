import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: {
          950: "#0A0A0F",
          900: "#0D0D15",
          800: "#12121C",
          700: "#1A1A28",
        },
        accent: {
          DEFAULT: "#6C5CE7",
          light: "#8B7CF7",
          dark: "#5646C6",
        },
        ember: {
          DEFAULT: "#F59E0B",
          light: "#FBBF24",
        },
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(108, 92, 231, 0.25)",
        "glow-sm": "0 0 24px rgba(108, 92, 231, 0.18)",
        "glow-amber": "0 0 32px rgba(245, 158, 11, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
