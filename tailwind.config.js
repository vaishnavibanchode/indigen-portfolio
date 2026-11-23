/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#050505',
          secondary: '#0a0a0a',
          card: 'rgba(255, 255, 255, 0.025)',
        },
        accent: {
          DEFAULT: 'var(--accent, #FF5A1F)',
          hover: '#FF733B',
          glow: 'rgba(255, 90, 31, 0.4)',
          subtle: 'rgba(255, 90, 31, 0.1)',
        },
        border: {
          grid: 'rgba(255, 255, 255, 0.12)',
          glass: 'rgba(255, 255, 255, 0.08)',
        },
        text: {
          primary: '#F5F5F7',
          secondary: '#A1A1AA',
          muted: '#52525B',
        }
      },
      fontFamily: {
        display: ['Unbounded', 'sans-serif'],
        sans: ['Manrope', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
