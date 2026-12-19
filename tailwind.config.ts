import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F1B2D",
        stage: "#0B1526",
        paper: "#F7F9FC",
        slate2: "#475467",
        slate3: "#52637A",
        line: "#CBD6E6",
        cobalt: "#175CD3",
        sky2: "#53B1FD",
        mist: "#B9C6D8",
      },
      fontFamily: {
        serif: ["Fraunces", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
