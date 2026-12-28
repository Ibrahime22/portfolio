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
        sora: ["Sora", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
      colors: {
        accent: "#1a6b4a",
        "accent-mid": "#2d9e70",
        "accent-light": "#d6ede3",
        bg: "#f5f4f0",
        surface: "#ffffff",
        surface2: "#f0efe9",
        ink: "#1a1a18",
        muted: "#6b6b65",
        hint: "#6f6f68",
      },
    },
  },
  plugins: [],
};
export default config;
