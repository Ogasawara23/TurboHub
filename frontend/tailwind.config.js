/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: '#00f3ff', // neon blue
        turbo: '#ff003c', // turbo red
        dark: {
          900: '#0a0a0a',
          800: '#141414',
          700: '#1e1e1e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
