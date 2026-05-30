/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        green: {
          deep: "#0B3D2E",
          mid: "#145C44",
          light: "#1A7A5A",
        },
        gold: {
          DEFAULT: "#C9A84C",
          light: "#E8C97A",
          pale: "#F5E9C8",
        },
        cream: "#F5EDD6",
        ink: "#060A08",
        dark: "#0D1410",
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "serif"],
        sans: ["'Jost'", "sans-serif"],
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(32px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        heroZoom: {
          "0%": { transform: "scale(1.08)" },
          "100%": { transform: "scale(1.0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        toastIn: {
          "0%": { opacity: "0", transform: "translateY(20px) scale(0.95)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2%, -3%)" },
          "30%": { transform: "translate(3%, -1%)" },
          "50%": { transform: "translate(-1%, 3%)" },
          "70%": { transform: "translate(2%, 1%)" },
          "90%": { transform: "translate(-3%, 2%)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 1s ease forwards",
        "hero-zoom": "heroZoom 9s ease-out forwards",
        float: "float 5s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "toast-in": "toastIn 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        grain: "grain 0.4s steps(1) infinite",
      },
    },
  },
  plugins: [],
};
