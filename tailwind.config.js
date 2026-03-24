
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        bravus: {
          black: '#0A0A0A',
          charcoal: '#1A1A1A',
          gold: '#C5A55A',
          goldLight: '#D4B872',
          cream: '#F5E6C8',
          red: '#B22234',
          blue: '#3C3B6E',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
