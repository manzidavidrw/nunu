/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"DM Serif Display"', 'serif'],
        body: ['Quicksand', 'sans-serif'],
      },
      colors: {
        blush: '#ffe3ee',
        rose: '#ff4d8d',
        'rose-dark': '#c9185a',
        plum: '#8a3b56',
      },
      keyframes: {
        pulseHeart: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.12)' },
        },
        floatUp: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(-115vh) rotate(25deg)', opacity: '0' },
        },
      },
      animation: {
        pulseHeart: 'pulseHeart 1.8s ease-in-out infinite',
        floatUp: 'floatUp linear forwards',
      },
    },
  },
  plugins: [],
}
