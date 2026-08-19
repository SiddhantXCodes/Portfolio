/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6",
        secondary: "#10b981",
        dark: "#1f2937",
        light: "#f9fafb",
      },
      animation: {
        "spin-slow": "spin 25s linear infinite",
        "pulse-fast": "pulse 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
