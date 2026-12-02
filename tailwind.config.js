/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Oswald', 'sans-serif'],
      },
      colors: {
        mv: {
          black: '#111111',
          dark: '#161616',
          card: '#1D1D1D',
          green: '#24C844',
          greenHover: '#1EB33B',
          greenDark: '#127A27',
        },
      },
    },
  },
  plugins: [],
}
