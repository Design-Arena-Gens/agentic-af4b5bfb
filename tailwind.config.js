/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neon-blue': '#00D9FF',
        'neon-purple': '#B24BF3',
        'neon-pink': '#FF006E',
        'dark-bg': '#0A0A0F',
        'dark-panel': '#13131A',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 217, 255, 0.5)',
        'neon-purple': '0 0 20px rgba(178, 75, 243, 0.5)',
      },
    },
  },
  plugins: [],
}
