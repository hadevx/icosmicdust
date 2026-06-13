/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        space: {
          50: '#f8f7fc',
          100: '#f0eef9',
          200: '#e0dcf0',
          300: '#c4bde0',
          400: '#a294cb',
          500: '#8673b3',
          600: '#6c5a95',
          700: '#594a7a',
          800: '#2a2742',
          900: '#181627',
          950: '#0c0b14',
        },
        nebula: {
          purple: '#5b4b8a',
          violet: '#7c5fc9',
          cyan: '#67e8f9',
          gold: '#d4af7a',
        },
        cosmic: {
          bg: '#0a0a12',
          card: '#12121c',
          cardHover: '#1a1a28',
          border: '#2a2a3d',
          text: '#c8c5d8',
          textLight: '#e7e5f0',
          accent: '#c5a46e',
          accentLight: '#d4af7a',
        }
      }
    },
  },
  plugins: [],
}
