import type { Config } from "tailwindcss";

import tailwindcssAnimate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      container: {
        center: true,
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          dark: "rgb(var(--primary-dark-rgb) / <alpha-value>)",
          light: "rgb(var(--primary-light-rgb) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "rgb(var(--secondary-default-rgb) / <alpha-value>)",
          green: "rgb(var(--secondary-green-rgb) / <alpha-value>)",
          blue: "rgb(var(--secondary-blue-rgb) / <alpha-value>)",
          white: "rgb(var(--secondary-white-rgb) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          orange: "rgb(var(--accent-orange-rgb) / <alpha-value>)",
          green: "rgb(var(--accent-green-rgb) / <alpha-value>)",
          pink: "rgb(var(--accent-pink-rgb) / <alpha-value>)",
          purple: "rgb(var(--accent-purple-rgb) / <alpha-value>)",
          secondaryPurple: "rgb(var(--accent-secondary-purple-rgb) / <alpha-value>)",
          code: "rgb(var(--accent-code-rgb) / <alpha-value>)",
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        line: "rgb(var(--line-rgb) / <alpha-value>)",
        gradient: {
          blue: "rgb(var(--gradient-blue-rgb) / <alpha-value>)",
          green: "rgb(var(--gradient-green-rgb) / <alpha-value>)",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      fontFamily: {
        "fira-code": ["var(--font-fira-code)", "monospace"],
        mono: ["var(--font-fira-code)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
