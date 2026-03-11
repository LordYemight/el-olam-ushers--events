import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['var(--font-heading)'],
        sans: ['var(--font-body)'],
      },
      colors: {
        primary: "#00695C",
        secondary: "#FFD700",
        accent: "#A87D2A",
      },
    },
  },
  plugins: [],
};
export default config;