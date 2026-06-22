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
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
        },
        romantic: {
          love: '#ff5a79',
          blush: '#ffb3c1',
          sweet: '#ffe5ec',
          gold: '#ffb703',
          lavender: '#c8b6ff',
          mint: '#b5e2fa',
          dark: '#1e1b1c',
        }
      },
      fontFamily: {
        sans: ['"Outfit"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'dice-spin': 'diceSpin 0.8s ease-out',
        'pop-in': 'popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'sparkle-float': 'sparkleFloat 1.2s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
        'float-slow': 'floatSlow 4s ease-in-out infinite',
      },
      keyframes: {
        diceSpin: {
          '0%': { transform: 'rotate(0deg) scale(1)' },
          '20%': { transform: 'rotate(-45deg) scale(0.9)' },
          '70%': { transform: 'rotate(720deg) scale(1.15)' },
          '100%': { transform: 'rotate(1080deg) scale(1)' },
        },
        popIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        sparkleFloat: {
          '0%': { transform: 'translateY(0) scale(0.5)', opacity: '1' },
          '100%': { transform: 'translateY(-60px) scale(1.2)', opacity: '0' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(244, 63, 94, 0.4)' },
          '50%': { boxShadow: '0 0 25px rgba(244, 63, 94, 0.8)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
