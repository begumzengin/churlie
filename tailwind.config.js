/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: '#FAF8F5',
        primary: '#556B2F',
        secondary: '#C5E1A5',
        surface: '#FFFFFF',
        text: '#11181C',
      }
    },
  },
  plugins: [],
}
