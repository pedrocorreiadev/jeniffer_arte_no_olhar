import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F8F5EF",
        nude: "#E7D7CB",
        rose: "#C5A395",
        cappuccino: "#806254",
        coffee: "#302622"
      },
      fontFamily: {
        sans: ["var(--font-body)", "Arial", "sans-serif"],
        serif: ["var(--font-heading)", "Georgia", "serif"]
      }
    }
  },
  plugins: []
};

export default config;
