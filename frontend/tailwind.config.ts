// tailwind.config.ts

import { nextui } from "@nextui-org/react";
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#7c3aed",
        accent: "#f59e0b",
        dark: "#080b14",
        light: "#f0f4ff",
        muted: "#94a3b8",
        surface: "#0f1629",
      },
      backgroundImage: {
        "gradient-main": "linear-gradient(135deg, #080b14 0%, #0f1629 50%, #0a0f1e 100%)",
        "gradient-card": "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(245,158,11,0.06) 100%)",
        "gradient-accent": "linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)",
        "gradient-hero": "radial-gradient(ellipse at 20% 50%, rgba(124,58,237,0.25) 0%, transparent 55%), radial-gradient(ellipse at 80% 20%, rgba(245,158,11,0.15) 0%, transparent 55%)",
        "gradient-glow": "radial-gradient(ellipse at center, rgba(124,58,237,0.3) 0%, transparent 70%)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "pulse-slow": "pulse 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(124,58,237,0.4)" },
          "100%": { boxShadow: "0 0 60px rgba(236,72,153,0.5)" },
        },
      },
    },
  },
  darkMode: "class",
  plugins: [nextui()],
};

export default config;
