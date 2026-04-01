/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        pacifico: ['Pacifico', 'cursive'],
      },
      colors: {
        melody: {
          pink: '#FF69B4',
          soft: '#FFB6C1',
          dark: '#0f0f0f',
        },
      },
    },
  },
  plugins: [],
}
