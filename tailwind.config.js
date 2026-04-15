/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00FF41',
        accent: '#FF007A',
        highlight: '#FFFF00',
        background: '#0a0a0a',
        card: '#141414'
      },
      fontFamily: {
        heading: ['Impact', 'sans-serif'],
        sans: ['Pretendard', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
