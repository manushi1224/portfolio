import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "sans-serif"],
        display: ["var(--font-outfit)", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      colors: {
        white: "#ffffff",
        black: "#0e1116",
        ink: {
          DEFAULT: "#0e1116",
          soft: "#1c2128",
          muted: "#4b5563",
        },
        paper: {
          DEFAULT: "#f7f6f3",
          alt: "#efede8",
          border: "#e2dfd8",
        },
        gray: {
          50: "#f7f6f3",
          100: "#efede8",
          200: "#e2dfd8",
          300: "#cfcabe",
          400: "#9c9689",
          500: "#6e695f",
          600: "#524e46",
          700: "#383530",
          800: "#22201d",
          900: "#0e1116",
        },
        accent: {
          primary: "#c84312", // WCAG AA burnt vermilion (~4.9:1 on white)
          primaryDark: "#a6360d",
          secondary: "#0f3d5e", // Deep blueprint slate
          highlight: "#d97706",
          success: "#057a55",
          error: "#c81e1e",
        },
      },
      borderRadius: {
        none: "0",
        sm: "0.25rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};
export default config;
