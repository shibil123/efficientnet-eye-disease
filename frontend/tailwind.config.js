/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d7fe',
          300: '#a5b8fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#1e3a5f',
          800: '#162d4a',
          900: '#0f1f33',
          950: '#081526',
        },
        teal: {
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
        },
        medical: {
          blue: '#1a4f8a',
          teal: '#0d9488',
          lightblue: '#e8f4fd',
          card: '#f8fafc',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(0,0,0,0.08)',
        cardHover: '0 8px 28px rgba(0,0,0,0.14)',
        sidebar: '4px 0 24px rgba(0,0,0,0.12)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0f1f33 0%, #1a4f8a 50%, #0d9488 100%)',
        'card-gradient': 'linear-gradient(135deg, #1a4f8a 0%, #0d9488 100%)',
        'subtle-gradient': 'linear-gradient(135deg, #f8fafc 0%, #e8f4fd 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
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
      },
    },
  },
  plugins: [],
}
