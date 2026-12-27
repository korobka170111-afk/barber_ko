/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0b0b0d',
          900: '#121215',
          800: '#1a1b1f',
          700: '#24262c',
          600: '#33363f',
        },
        brass: {
          300: '#e3c68a',
          400: '#d4af6a',
          500: '#c9a25a',
          600: '#a8823f',
        },
      },
      fontFamily: {
        display: ['"Oswald"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
