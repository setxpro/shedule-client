// tailwind.config.js
import PrimeUI from 'tailwindcss-primeui';

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  darkMode: ['selector', '[class~="my-app-dark"]'],
  theme: {
    extend: {},
  },
  plugins: [PrimeUI],
}

