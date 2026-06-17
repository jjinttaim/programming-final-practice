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
        bg: {
          DEFAULT: "#0a0e16",
          soft: "#0d1320",
          panel: "#121826",
          elevated: "#161d2e",
        },
        border: {
          DEFAULT: "#222b3d",
          soft: "#1a2233",
          strong: "#2e3a52",
        },
        ink: {
          DEFAULT: "#e6edf6",
          soft: "#aab4c5",
          muted: "#6b7689",
          faint: "#4a5466",
        },
        brand: {
          DEFAULT: "#6366f1",
          violet: "#8b5cf6",
          pink: "#ec4899",
          soft: "#818cf8",
        },
        ok: {
          DEFAULT: "#34d399",
          dim: "#10b981",
          bg: "#0d2a22",
        },
        bad: {
          DEFAULT: "#f87171",
          dim: "#ef4444",
          bg: "#2c1416",
        },
        warn: {
          DEFAULT: "#fbbf24",
          dim: "#f59e0b",
        },
        info: {
          DEFAULT: "#38bdf8",
          dim: "#0ea5e9",
        },
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "Menlo",
          "Monaco",
          "Consolas",
          "D2Coding",
          "monospace",
        ],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(99,102,241,0.3), 0 8px 30px -8px rgba(99,102,241,0.35)",
        panel: "0 1px 0 0 rgba(255,255,255,0.03) inset, 0 12px 30px -16px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #6366f1 0%, #8b5cf6 45%, #ec4899 100%)",
        "brand-radial":
          "radial-gradient(1200px 600px at 10% -10%, rgba(99,102,241,0.14), transparent 60%), radial-gradient(900px 500px at 100% 0%, rgba(236,72,153,0.10), transparent 55%)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pop": {
          "0%": { transform: "scale(0.96)", opacity: "0.5" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        shake: {
          "0%,100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-4px)" },
          "75%": { transform: "translateX(4px)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out",
        pop: "pop 0.18s ease-out",
        shake: "shake 0.3s ease-in-out",
      },
    },
  },
  plugins: [],
};

export default config;
