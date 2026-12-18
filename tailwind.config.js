/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./privacy/index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f2efe8",
        "paper-2": "#e9e4d9",
        ink: "#161614",
        "ink-2": "#1e1e1b",
        muted: "#6c685f",
        line: "#d8d1c3",
        accent: "#a8441f",
        "accent-dark": "#8a3617",
        forest: "#2b372c",
        sand: "#e8c48a",
      },
      fontFamily: {
        sans: ['"Instrument Sans"', "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};
