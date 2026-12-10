import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}', './src/assets/dancers/*.svg'],
  theme: {
    extend: {
      // Dhaka Weave: loom black and dhaka red own whole regions, cotton carries
      // long reading, and the thread colours live only inside woven bands.
      colors: {
        loom: { DEFAULT: '#151114', soft: '#231c21', muted: '#b9b0b5' },
        dhaka: { DEFAULT: '#b51f2c', deep: '#7d1420' },
        cotton: { DEFAULT: '#f3efe8', deep: '#e6dfd4' },
        ink: { DEFAULT: '#1e1a1d', muted: '#5a5257' },
        marigold: '#f2a516',
        orange: '#e0601b',
        leaf: '#2f7d3a',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Familjen Grotesk"', 'system-ui', 'sans-serif'],
        limbu: ['"Noto Sans Limbu"', 'sans-serif'],
        sunuwar: ['"Noto Sans Sunuwar"', 'sans-serif'],
        kiratrai: ['Kanchenjunga', 'sans-serif'],
      },
      keyframes: {
        // A piece picked up off the bed: rises and settles.
        lift: {
          from: { transform: 'translateY(12px) rotate(2deg)', opacity: '0.3' },
          to: { transform: 'translateY(0) rotate(-3deg)', opacity: '1' },
        },
        weave: {
          from: { clipPath: 'inset(0 100% 0 0)' },
          to: { clipPath: 'inset(0 0 0 0)' },
        },
      },
      animation: {
        weave: 'weave 1.2s steps(12, end) both',
        lift: 'lift 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [typography],
};
