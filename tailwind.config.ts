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
        lumi: {
          gold: "#FFB800",
          orange: "#FF6B35",
          peach: "#FF8E53",
          white: "#FFFDF7",
          charcoal: "#1A1A2E",
          gray: "#4A4A5A",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "lumi-gradient": "linear-gradient(135deg, #FFB800 0%, #FF6B35 50%, #FF8E53 100%)",
        "lumi-gradient-subtle": "linear-gradient(135deg, rgba(255,184,0,0.1) 0%, rgba(255,107,53,0.1) 100%)",
        "lumi-radial": "radial-gradient(circle at 50% 0%, rgba(255,184,0,0.15) 0%, transparent 50%)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(255,184,0,0.3)" },
          "100%": { boxShadow: "0 0 40px rgba(255,184,0,0.6)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
