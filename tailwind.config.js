/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'Cambria', 'serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#10204A', // hero, footer, prayer panel, main text, dark buttons
          700: '#1A2F66', // hero circle, form fields on navy
          600: '#22397A', // second hero circle
        },
        gold: {
          DEFAULT: '#E8B04B', // buttons on dark, Sabbath strip, highlighted words
          100: '#FCEBC4', // library panel, icon tiles
          700: '#B07A12', // link hover, italic accents on light backgrounds
          800: '#8A5E0B', // small uppercase labels on light backgrounds
        },
        cream: '#FBF7EF', // page background, light text on navy
        sky: {
          section: '#EAF2FB', // "Our heart" background
          tile: '#D9E8F8', // light blue icon tile
        },
        mint: '#DCEFE6', // light green icon tile
        muted: {
          DEFAULT: '#43507A', // body text on light backgrounds
          onNavy: '#D6DEF3', // body text on navy
        },
        rule: '#D9CFB8', // hairline dividers
        card: '#E6DECC', // card borders
      },
      borderRadius: {
        card: '24px',
        panel: '32px',
      },
      boxShadow: {
        lift: '0 10px 24px rgba(16, 32, 74, 0.18)',
      },
    },
  },
  plugins: [],
}
