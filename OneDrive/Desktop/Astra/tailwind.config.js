/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        },
        alert: {
          light: '#fecdd3',
          DEFAULT: '#e11d48',
          dark: '#9f1239',
        }
      },
      animation: {
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-glow': 'pulse-glow 2s infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { transform: 'scale(1)', opacity: 1, boxShadow: '0 0 10px rgba(225, 29, 72, 0.8)' },
          '50%': { transform: 'scale(1.1)', opacity: 0.8, boxShadow: '0 0 20px rgba(225, 29, 72, 0.4)' },
        }
      }
    },
  },
  plugins: [],
}
