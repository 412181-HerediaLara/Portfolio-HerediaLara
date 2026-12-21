/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.html",
    "./src/**/*.ts"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0A0D14',
          800: '#121A2B',
          700: '#1B2640',
        },
        cobalt: {
          600: '#1E4FB5',
        },
        sky: {
          500: '#4A90E2',
        },
        periwinkle: {
          300: '#8FA8D8',
        },
        ice: {
          200: '#BFD9F5',
        },
        cyan: {
          300: '#9BE8F2',
        },
        cream: {
          100: '#F2EFE6',
        },
        steel: {
          300: '#B9C2D0',
        },
      },
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        display: ['"Unbounded"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'signature-chrome': 'linear-gradient(160deg, #1E4FB5 0%, #4A90E2 45%, #BFD9F5 80%, #F2EFE6 100%)',
        'card-glow': 'radial-gradient(circle at 80% 0%, rgba(74, 144, 226, 0.16), transparent 55%), radial-gradient(circle at 0% 100%, rgba(30, 79, 182, 0.12), transparent 50%)',
      },
    }
  },
  plugins: [],
}
