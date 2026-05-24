/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 0 40px rgba(255, 184, 107, 0.25)",
      },
      colors: {
        ink: {
          50: "#f6f7fb",
          100: "#eceff7",
          200: "#d5dbeb",
          300: "#b4bfd8",
          400: "#8795b7",
          500: "#5f6d93",
          600: "#455476",
          700: "#34405a",
          800: "#222d43",
          900: "#111725",
        },
      },
    },
  },
  plugins: [],
};
