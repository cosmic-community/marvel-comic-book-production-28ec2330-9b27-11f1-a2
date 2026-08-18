/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        marvel: {
          red: '#ED1D24',
          'red-dark': '#B0121A',
          black: '#0D0D0D',
          dark: '#151515',
          gray: '#1F1F1F',
        },
      },
      fontFamily: {
        comic: ['"Bangers"', 'cursive'],
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}