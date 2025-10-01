/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,ts,css}',
    './src/app/**/*.{html,ts,css}'
  ],
  theme: {
    extend: {
      colors: {
        nude: {
          50: '#fdfcfb',
          100: '#fbf9f7',
          200: '#f7f3ef',
          300: '#f0ebe4',
          400: '#e8dfd4',
          500: '#d4c4b5',
          600: '#bca890',
          700: '#9c8a75',
          800: '#7b6a5a',
          900: '#5a4a3f',
        },
      },
      backgroundImage: {
        'nude-gradient': 'linear-gradient(135deg, #fbf9f7 0%, #f0ebe4 100%)',
        'nude-card': 'linear-gradient(180deg, #fff7ef 0%, #f7f3ef 100%)',
      },
    },
  },
  plugins: [],
}
