/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Traditional Indian Craft Color Palette
        mustard: {
          50: '#FEF9EE',
          100: '#FDF2D7',
          200: '#FBE4AF',
          300: '#F7D07E',
          400: '#F2B94A',
          500: '#E5A93C', // Signature Mustard Yellow
          600: '#D49018',
          700: '#B6760B',
          800: '#945F0D',
          900: '#7A4E0F',
        },
        indigoCraft: {
          50: '#F0F4FA',
          100: '#DCE6F3',
          200: '#BDD0E9',
          300: '#8FB2DC',
          400: '#5A8CC9',
          500: '#356BB0',
          600: '#2B4C7E', // Signature Indigo Blue
          700: '#223B62',
          800: '#1E3250',
          900: '#18273E',
        },
        earthyGreen: {
          50: '#F2F8F4',
          100: '#E1F0E7',
          200: '#C4E1D0',
          300: '#9BCCB1',
          400: '#6CB08E',
          500: '#46936F',
          600: '#2D5A43', // Signature Earthy Green
          700: '#264B38',
          800: '#213D2F',
          900: '#1C3328',
        },
        forest: {
          50: '#F2F8F4',
          100: '#E1F0E7',
          200: '#C4E1D0',
          300: '#9BCCB1',
          400: '#6CB08E',
          500: '#46936F',
          600: '#2D5A43',
          700: '#264B38',
          800: '#213D2F',
          900: '#1C3328',
        },
        dullRed: {
          50: '#FDF3F1',
          100: '#FBE4DF',
          200: '#F7CEC5',
          300: '#F0ADA0',
          400: '#E58170',
          500: '#D65B47',
          600: '#B84A39', // Signature Dull Terracotta Red
          700: '#9A3A2C',
          800: '#7F3126',
          900: '#6A2B23',
        },
        parchment: {
          50: '#FDFBF7',
          100: '#F9F5EE',
          200: '#F2EBE0',
          300: '#E6D9C5',
          400: '#D5C2A5',
          500: '#BFA682',
        },
        terracotta: {
          50: '#FDF4F0',
          100: '#F9E5DD',
          200: '#F4CEBE',
          300: '#E9AB93',
          400: '#DC7E5F',
          500: '#C85A32',
          600: '#B04423',
          700: '#91351A',
          800: '#752D19',
          900: '#5F2718',
        },
        sand: {
          50: '#FAF8F5',
          100: '#F5EFEB',
          200: '#ECE3DB',
          300: '#DCD0C4',
        },
        charcoal: {
          DEFAULT: '#1E2321',
          soft: '#2D3431',
          muted: '#5A6360',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}