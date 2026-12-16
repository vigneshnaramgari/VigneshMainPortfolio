/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      gridTemplateColumns: {
        auto: "repeat(auto-fit,minmax(280px,1fr))",
      },

      fontFamily: {
        heading: ["Bebas Neue", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },

      fontSize: {
        display: ["clamp(3.5rem,12vw,10rem)", { lineHeight: "0.82", letterSpacing: "-0.02em" }],
        "section-title": ["clamp(3rem,8vw,7rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
      },

      colors: {
        background: "#F5F2EB",
        foreground: "#111111",
        surface: "#FFFFFF",
        border: "#D9D5CC",
        accent: "#C45C3E",
      },

      letterSpacing: {
        tighter: "-0.06em",
      },

      boxShadow: {
        card: "0 8px 30px rgba(0,0,0,0.04)",
        frame: "8px 8px 0 rgba(17,17,17,0.08)",
      },

      transitionTimingFunction: {
        smooth: "cubic-bezier(.22,1,.36,1)",
      },
    },
  },

  plugins: [],
};
