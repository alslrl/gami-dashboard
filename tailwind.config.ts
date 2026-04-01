import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#0a0a0a",
          secondary: "#111111",
          tertiary: "#1a1a1a",
          card: "#141414",
        },
        border: {
          DEFAULT: "#222222",
          subtle: "#1a1a1a",
        },
        text: {
          primary: "#e8e8e8",
          secondary: "#888888",
          muted: "#555555",
        },
        accent: {
          green: "#00ff88",
          red: "#ff3366",
          yellow: "#ffcc00",
          blue: "#4488ff",
          purple: "#aa44ff",
        },
        regime: {
          trending: "#4488ff",
          mean_reverting: "#00ff88",
          high_vol: "#ffcc00",
        },
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "Menlo", "monospace"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
