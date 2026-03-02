/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#00D084',
          50: '#E6FFF5',
          100: '#B3FFE0',
          200: '#80FFCC',
          300: '#4DFFB8',
          400: '#1AFFA3',
          500: '#00D084',
          600: '#00A86A',
          700: '#008050',
          800: '#005836',
          900: '#00301C',
        },
        dark: {
          DEFAULT: '#1A1A2E',
          50: '#F5F5F8',
          100: '#E0E0E8',
          200: '#B3B3C6',
          300: '#8686A4',
          400: '#595982',
          500: '#2D2D60',
          600: '#24244E',
          700: '#1A1A2E',
          800: '#121220',
          900: '#0A0A12',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}