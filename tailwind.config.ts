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
        yupo: {
          blue: "#104075",
          yellow: "#F8BD03",
          navy: "#071C2F",
          light: "#EEF5FA",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Satoshi", "General Sans", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "1rem",
        lg: "1.5rem",
        xl: "2rem",
        "2xl": "2.5rem",
      },
    },
  },
  plugins: [],
};

export default config;