/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './layouts/**/*.{js,jsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1200px' },
    },
    extend: {
      colors: {
        // Warm paper background tones.
        paper: {
          DEFAULT: '#f8f6f1',
          100: '#f1ede4',
          200: '#e5dfd2',
        },
        // Soft charcoal for text and dark sections.
        ink: {
          DEFAULT: '#17181b',
          800: '#25272c',
          700: '#383b42',
          600: '#52555d',
          500: '#71747c',
        },
        // Sage teal, a deeper take on the original brand color (#88bbbc).
        sage: {
          50: '#f0f6f5',
          100: '#dcebea',
          200: '#bcd8d8',
          300: '#88bbbc',
          400: '#5f9fa0',
          500: '#438486',
          600: '#356a6c',
          700: '#2c5658',
          800: '#26474a',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'ui-serif', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgb(23 24 27 / 0.04), 0 12px 32px -16px rgb(23 24 27 / 0.22)',
        lift: '0 2px 6px rgb(23 24 27 / 0.05), 0 32px 64px -28px rgb(23 24 27 / 0.4)',
      },
    },
  },
  plugins: [],
}
