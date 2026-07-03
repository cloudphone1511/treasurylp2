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
        navy: {
          50: "#E8ECF1",
          100: "#C5CDD9",
          200: "#9EACBF",
          300: "#778BA5",
          400: "#5A7291",
          500: "#3D597D",
          600: "#375175",
          700: "#2F486A",
          800: "#273E60",
          900: "#1A2E4D",
          950: "#0F1D33",
        },
        gold: {
          50: "#FFF8E1",
          100: "#FFECB3",
          200: "#FFE082",
          300: "#FFD54F",
          400: "#FFCA28",
          500: "#FFC107",
          600: "#FFB300",
          700: "#FFA000",
          800: "#FF8F00",
          900: "#FF6F00",
          950: "#E65100",
        },
        surface: {
          DEFAULT: "rgba(15, 29, 51, 0.6)",
          light: "rgba(26, 46, 77, 0.4)",
          medium: "rgba(26, 46, 77, 0.6)",
          heavy: "rgba(26, 46, 77, 0.8)",
        },
        glass: {
          DEFAULT: "rgba(255, 255, 255, 0.05)",
          light: "rgba(255, 255, 255, 0.08)",
          medium: "rgba(255, 255, 255, 0.12)",
          heavy: "rgba(255, 255, 255, 0.15)",
          border: "rgba(255, 255, 255, 0.1)",
        },
      },
      fontFamily: {
        inter: ["Inter", "system-ui", "sans-serif"],
        manrope: ["Manrope", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        "ticker": "ticker 30s linear infinite",
        "ticker-slow": "ticker 60s linear infinite",
        "fade-in": "fadeIn 0.5s ease-out",
        "fade-up": "fadeUp 0.6s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "shimmer": "shimmer 2s ease-in-out infinite",
        "slide-down": "slideDown 0.4s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "network": "networkPulse 4s ease-in-out infinite",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255, 193, 7, 0.1)" },
          "50%": { boxShadow: "0 0 40px rgba(255, 193, 7, 0.3)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        networkPulse: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.6" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-nav": "linear-gradient(180deg, rgba(15,29,51,1) 0%, rgba(15,29,51,0.95) 100%)",
        "gradient-hero": "linear-gradient(135deg, rgba(15,29,51,1) 0%, rgba(26,46,77,0.9) 50%, rgba(15,29,51,0.8) 100%)",
        "gradient-card": "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
        "gradient-gold": "linear-gradient(135deg, #FFC107 0%, #FF8F00 100%)",
        "gradient-gold-soft": "linear-gradient(135deg, rgba(255,193,7,0.1) 0%, rgba(255,143,0,0.05) 100%)",
      },
      boxShadow: {
        "glass": "0 8px 32px rgba(0, 0, 0, 0.2)",
        "glass-sm": "0 4px 16px rgba(0, 0, 0, 0.15)",
        "glass-lg": "0 16px 48px rgba(0, 0, 0, 0.3)",
        "gold": "0 0 20px rgba(255, 193, 7, 0.2)",
        "gold-lg": "0 0 40px rgba(255, 193, 7, 0.3)",
        "navy": "0 4px 20px rgba(15, 29, 51, 0.4)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
  ],
};

export default config;
