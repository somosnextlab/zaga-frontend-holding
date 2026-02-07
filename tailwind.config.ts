import type { Config } from "tailwindcss";

const config = {
  darkMode: "media",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        zaga: {
          primary: "hsl(var(--color-primary))",
          "primary-hover": "hsl(var(--color-primary-hover))",
          "green-gray": "hsl(var(--color-zaga-green-gray))",
          "green-hover": "hsl(var(--color-zaga-green-hover))",
          silver: "hsl(var(--color-zaga-silver))",
          black: "hsl(var(--color-zaga-black))",
          text: "hsl(var(--color-zaga-text))",
          white: "hsl(var(--color-zaga-white))",
          "gray-50": "hsl(var(--color-zaga-gray-50))",
          "gray-100": "hsl(var(--color-zaga-gray-100))",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;

