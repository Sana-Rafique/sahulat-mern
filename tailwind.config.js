/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        emeraldBrand: '#064e3b',
        goldAccent: '#d97706'
      }
    }
  },
  plugins: []
};
