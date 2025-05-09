import { heroui } from "@heroui/theme";
import { heroui } from "@heroui/theme";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/layouts/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/layouts/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#7E2817",
          // 50: "#EFF6FF",
          // 100: "#DBEAFE",
          // 200: "#BFDBFE",
          // 300: "#93C5FD",
          // 400: "#60A5FA",
          500: "#7E2817", // Same as DEFAULT
          // 600: "#2563EB",
          // 700: "#1D4ED8",
          // 800: "#1E40AF",
          // 900: "#1E3A8A",
          // 950: "#172554",
        },
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#7E2817",
          // 50: "#EFF6FF",
          // 100: "#DBEAFE",
          // 200: "#BFDBFE",
          // 300: "#93C5FD",
          // 400: "#60A5FA",
          500: "#7E2817", // Same as DEFAULT
          // 600: "#2563EB",
          // 700: "#1D4ED8",
          // 800: "#1E40AF",
          // 900: "#1E3A8A",
          // 950: "#172554",
        },
      },
    },
  },
  darkMode: "class",
  plugins: [heroui()],
  corePlugins: {
    filter: true,
  },
};
