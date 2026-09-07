/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Make sure you load Inter in index.html via Google Fonts or a local file
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        display: ['Satoshi', 'Inter', 'system-ui', 'sans-serif'], // optional extra for big headings
      },
      colors: {
        kasa: {
          bg: '#f5f5f7',       // soft neutral background
          surface: '#ffffff',  // cards / sections
          dark: '#111111',     // main dark text
          muted: '#6b7280',    // secondary text (similar to neutral-500/600)
          accent: '#f97316',   // warm accent (orange)
          accentSoft: '#fef3e7',
        },
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        soft: '0 18px 45px rgba(15, 23, 42, 0.12)',
      },
    },
  },
  plugins: [],
}
