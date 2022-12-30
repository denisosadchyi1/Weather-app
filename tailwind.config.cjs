/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Tailwind 3.2 stops at the 900 shades and has no 15% opacity step.
      colors: {
        slate: { 950: '#020617' },
        indigo: { 950: '#1e1b4b' },
        sky: { 950: '#082f49' },
        violet: { 950: '#2e1065' },
      },
      opacity: { 15: '0.15' },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        shimmer: { '100%': { transform: 'translateX(100%)' } },
      },
      animation: {
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
  plugins: [],
};
