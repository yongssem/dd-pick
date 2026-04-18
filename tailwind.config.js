/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pixel: {
          primary: '#FF9500',
          accent: '#4A90E2',
          bg: '#FFF8F0',
          winner: '#FF3B30',
          dark: '#1A2A4A',
        },
      },
      fontFamily: {
        pixel: ['Galmuri11', 'monospace'],
      },
    },
  },
  plugins: [],
}
