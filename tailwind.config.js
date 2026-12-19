/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        t1: 'var(--text)',
        t2: 'var(--text-2)',
        t3: 'var(--text-3)',
        line: 'var(--card-border)',
        inner: 'var(--inner)',
      },
    },
  },
  plugins: [],
};
