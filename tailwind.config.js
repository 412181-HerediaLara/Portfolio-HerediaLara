module.exports = {
  content: [
    "./src/**/*.html",
    "./src/**/*.ts"
  ],
  theme: {
    extend: {
      colors: {
        'y2k-pink': '#ff69b4',
        'y2k-purple': '#9370db',
        'y2k-cyan': '#00ffff',
        'y2k-magenta': '#ff00ff',
        'y2k-neon': '#00ff00',
        'chrome-silver': '#c0c0c0',
        'chrome-gold': '#d4af37',
      },
      fontFamily: {
        'y2k': ['"Comic Sans MS"', 'Cursive', 'system-ui'],
        'digital': ['"Courier New"', 'monospace'],
      }
    }
  },
  plugins: [],
}