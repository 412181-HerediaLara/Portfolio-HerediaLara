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
          900: '#0E1420',
          800: '#121A2B',
          700: '#1A2640',
        },
        cobalt: {
          600: '#1E4FB6',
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
          100: '#F2EFE8',
        },
        steel: {
          300: '#B9C2D0',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'signature-chrome': 'linear-gradient(90deg, #1E4FB6 0%, #4A90E2 35%, #BFD9F5 75%, #F2EFE8 100%)',
        'card-glow': 'radial-gradient(circle at 80% 0%, rgba(74, 144, 226, 0.16), transparent 55%), radial-gradient(circle at 0% 100%, rgba(30, 79, 182, 0.12), transparent 50%)',
      },
    }
  },
  plugins: [],
}
