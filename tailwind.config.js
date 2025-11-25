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
        pink: {
          50: '#fef7f7',
          100: '#fdeaef',
          200: '#fbd5e1',
          300: '#f7b5ca',
          400: '#f289aa',
          500: '#ea5f8b',
          600: '#d73b6d',
          700: '#b92955',
          800: '#9b254a',
          900: '#832342',
          950: '#4a1020',
        },
        rose: {
          50: '#fff1f1',
          100: '#ffe0e1',
          200: '#ffc7c9',
          300: '#ff9fa3',
          400: '#ff6b70',
          500: '#ff3b47',
          600: '#ed1c24',
          700: '#c8161c',
          800: '#a5171c',
          900: '#881a1e',
          950: '#4b090c',
        },
        cream: {
          50: '#fefcf9',
          100: '#fdf8f1',
          200: '#fbede1',
          300: '#f7dcc7',
          400: '#f0c39e',
          500: '#e8a474',
          600: '#df8a54',
          700: '#d2733e',
          800: '#af5f37',
          900: '#8d5032',
          950: '#4c2919',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'Arial', 'sans-serif'],
        'display': ['Playfair Display', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-gentle': 'pulseGentle 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGentle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}