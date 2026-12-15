/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './404.html', './assets/js/main.js'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2333e8',
          600: '#1a27b8',
          700: '#151f9e',
          300: '#8f9bff',
          200: '#c4c9ff',
          100: '#e3e6ff',
        },
        accent: {
          DEFAULT: '#ff3b2f',
          soft: '#ff8a80',
          dark: '#d62a1f',
          darker: '#b3261e',
        },
        ink: {
          DEFAULT: '#15151c',
          card: '#23233a',
          muted: '#4a4a5c',
          soft: '#c9c9d6',
          light: '#dedee8',
        },
        lavender: {
          DEFAULT: '#eceeff',
          line: '#c8ccf0',
        },
        line: '#dfe1f2',
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'Impact', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
