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
          950: '#090D16',
          900: '#0F1524',
          850: '#151D31',
          800: '#1C2640'
        },
        accent: {
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7'
        }
      }
    }
  },
  plugins: []
}
