/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Nature Editorial Core Palette
        forest: {
          DEFAULT: '#1E3A2B',
          950: '#0E1C15',
          900: '#14271D',
          800: '#1E3A2B',
          700: '#2A4E3B',
          600: '#38634D',
          500: '#4D7D64',
          100: '#E6ECE8',
        },
        terracotta: {
          DEFAULT: '#8C4A2F',
          900: '#5A2E1C',
          800: '#753C26',
          700: '#8C4A2F',
          600: '#A65A3B',
          500: '#C27351',
          100: '#F5ECE7',
        },
        clay: {
          DEFAULT: '#8C4A2F',
          900: '#5A2E1C',
          800: '#753C26',
          700: '#8C4A2F',
          600: '#A65A3B',
          500: '#C27351',
          100: '#F5ECE7',
        },
        bamboo: {
          DEFAULT: '#D8C8A6',
          500: '#B5A075',
          400: '#E8DEC8',
          300: '#D8C8A6',
          200: '#C5B28B',
          100: '#F4EFE3',
        },
        water: {
          DEFAULT: '#3A6351',
          700: '#2C4E3F',
          600: '#3A6351',
          500: '#4A7A65',
          100: '#E5EFEA',
        },
        parchment: {
          DEFAULT: '#FAF7F2',
          50: '#FAF7F2',
          100: '#F2EDE4',
          200: '#E5DDCE',
          300: '#D8CDBA',
          400: '#C9BC9F',
        },
        linen: {
          DEFAULT: '#F2EDE4',
          50: '#FAF7F2',
          100: '#F2EDE4',
          200: '#E8E1D3',
        },
        charcoal: {
          DEFAULT: '#212824',
          950: '#131715',
          900: '#212824',
          800: '#2C342F',
          700: '#3E4642',
          500: '#5D6862',
          400: '#7B8580',
          200: '#BDC4C0',
        },
        bark: {
          950: '#131715',
          900: '#212824',
          800: '#2C342F',
          700: '#3E4642',
          500: '#5D6862',
          400: '#7B8580',
          200: '#BDC4C0',
        }
      },
      fontFamily: {
        serifBengali: ['"Noto Serif Bengali"', 'Georgia', 'serif'],
        sansBengali: ['"Hind Siliguri"', 'system-ui', 'sans-serif'],
        serifEng: ['"Cormorant Garamond"', 'Garamond', 'serif'],
        sansEng: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
