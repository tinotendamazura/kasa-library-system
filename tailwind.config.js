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
          line: '#3A5090', // outlined tags on navy
          900: '#0B1633', // photo viewer background
        },
        gold: {
          DEFAULT: '#E8B04B', // buttons on dark, Sabbath strip, highlighted words
          100: '#FCEBC4', // library panel, icon tiles
          300: '#F3CB7A', // gallery hero label
          600: '#C48A1C', // large numerals and arrows on light backgrounds
          700: '#B07A12', // link hover, italic accents on light backgrounds
          800: '#8A5E0B', // small uppercase labels on light backgrounds
        },
        cream: '#FBF7EF', // page background, light text on navy
        sky: {
          section: '#EAF2FB', // "Our heart" background
          tile: '#D9E8F8', // light blue icon tile
          label: '#2E5FA8', // small uppercase labels on light blue
        },
        mint: '#DCEFE6', // light green icon tile
        tint: {
          blue: '#E3EBF7', // book cover backgrounds
          gold: '#F6E6C4',
          green: '#DCEFE6',
          rose: '#F3E1DA',
        },
        available: {
          DEFAULT: '#1F5A40', // Available badge text
          dot: '#1F8A5B',
        },
        loan: {
          DEFAULT: '#EEE9DF', // On loan badge background
          text: '#5A5440',
          dot: '#8C8570',
        },
        muted: {
          DEFAULT: '#43507A', // body text on light backgrounds
          onNavy: '#D6DEF3', // body text on navy
          soft: '#C9D3EE', // secondary text in the gallery hero and viewer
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
