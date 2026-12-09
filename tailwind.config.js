/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:  ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'Cambria', 'serif'],
      },
      colors: {
        kasa: {
          cream:      '#f9f7f2',   // warm off-white background
          charcoal:   '#1e1e1e',   // dark text
          green:      '#2d5a3d',   // deep forest green (primary actions)
          greenHover: '#244a32',
          gold:       '#c89b40',   // warm ochre/gold accent
          goldSoft:   '#f5edd8',   // very light gold tint
          muted:      '#6b6b5e',   // warm grey muted text
          surface:    '#ffffff',
          border:     '#e5e0d6',   // warm border
        },
      },
      borderRadius: {
        'xl':  '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        soft: '0 4px 24px rgba(30,30,30,0.08)',
        card: '0 2px 12px rgba(30,30,30,0.07)',
      },
    },
  },
  plugins: [],
}
