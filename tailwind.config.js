/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#885200',
        'primary-container': '#ff9f0a',
        'primary-fixed-dim': '#ffb868',
        secondary: '#4f5e81',
        'secondary-fixed': '#d9e2ff',
        'secondary-fixed-dim': '#b7c6ee',
        'on-secondary-fixed': '#0a1a3a',
        'on-secondary-container': '#4e5d80',
        surface: '#f8f9fa',
        'surface-container': '#edeeef',
        'surface-container-low': '#f3f4f5',
        'surface-container-high': '#e7e8e9',
        'surface-container-highest': '#e1e3e4',
        'on-surface': '#191c1d',
        'on-surface-variant': '#544433',
        'outline-variant': '#dac3ad',
        error: '#ba1a1a',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        offset: '0 8px 0 0 #0a1a3a',
        'offset-lg': '0 10px 0 0 #0a1a3a',
        'offset-sm': '0 4px 0 0 #4f5e81',
        'offset-sm-hover': '0 6px 0 0 #4f5e81',
      },
      maxWidth: {
        canvas: '800px',
      },
    },
  },
  plugins: [],
}
