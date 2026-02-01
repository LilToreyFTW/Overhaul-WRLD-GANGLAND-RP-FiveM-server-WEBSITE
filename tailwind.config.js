/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        owg: {
          gold: '#D4AF37',
          dark: '#0a0a0b',
          charcoal: '#1a1a1e',
          smoke: '#2d2d33',
        },
      },
      fontFamily: {
        heading: ['Bebas Neue', 'Impact', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
