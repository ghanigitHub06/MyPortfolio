/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        terminal: {
          green: "#00ff9d",
          amber: "#ffb347",
          cyan: "#00e5ff",
          red: "#ff4757",
          bg: "#0a0e0c",
          surface: "#0f1410",
          card: "#111916",
          border: "#1a2b1f",
          muted: "#2a3f30",
          text: "#8aab8f",
        },
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "monospace"],
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      animation: {
        blink: "blink 1s step-end infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        blink: { "0%,100%": { opacity: 1 }, "50%": { opacity: 0 } },
        glow: {
          from: { boxShadow: "0 0 10px #00ff9d33, 0 0 20px #00ff9d11" },
          to: { boxShadow: "0 0 20px #00ff9d66, 0 0 40px #00ff9d22" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
