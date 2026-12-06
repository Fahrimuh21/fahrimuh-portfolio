/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif']
      },
      colors: {
        navy: {
          950: '#0B0E17',
          900: '#111625',
          850: '#151B2E',
          800: '#1B233A'
        },
        limeaccent: {
          400: '#D9F154',
          500: '#C8E64C'
        }
      }
    }
  },
  plugins: []
}
