/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#020203', // Premium absolute black background
          900: '#09090b', // Deep zinc black (for cards)
          850: '#0e0e11', // Custom dark layer
          800: '#18181b', // Card borders
          700: '#27272a',
          400: '#a1a1aa',
          200: '#e4e4e7',
        },
        brand: {
          emerald: {
            DEFAULT: '#10b981',
            light: '#34d399',
            dark: '#059669',
            glow: 'rgba(16, 185, 129, 0.15)',
          },
          gold: {
            DEFAULT: '#eab308',
            light: '#fde047',
            dark: '#ca8a04',
          }
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, rgba(24, 24, 27, 0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(24, 24, 27, 0.3) 1px, transparent 1px)",
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
