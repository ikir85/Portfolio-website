/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,tsx}"],
  darkMode: "class",
  theme: {
    screens: {
      sm: "501px",
      md: "821px",
      lg: "1201px",
      xl: "2561px",
    },
    extend: {
      flex: {
        3: "3 3 0%",
      },
      fontFamily: {
        syne: ["Syne", "sans-serif"],
        inter: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        accent: {
          DEFAULT: "#3B82F6",
          hover: "#2563EB",
          light: "#DBEAFE",
        },
        editorial: {
          black: "#0A0A0A",
          white: "#F5F5F4",
          gray: "#71717A",
        },
      },
      letterSpacing: {
        editorial: "0.08em",
        tight: "-0.02em",
        tighter: "-0.04em",
      },
    },
  },
  plugins: [],
};
