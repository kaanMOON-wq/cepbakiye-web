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
        canvas: '#060A0E',
        surface: {
          DEFAULT: '#0B1117',
          raised: '#111A22',
          container: '#17222D',
          glass: 'rgba(11, 17, 23, 0.78)',
          card: 'rgba(15, 23, 31, 0.75)',
        },
        primary: {
          DEFAULT: '#10B981',
          hover: '#059669',
          glow: 'rgba(16, 185, 129, 0.25)',
          muted: 'rgba(16, 185, 129, 0.12)',
        },
        secondary: {
          DEFAULT: '#06B6D4',
          glow: 'rgba(6, 182, 212, 0.25)',
        },
        tertiary: {
          DEFAULT: '#F59E0B',
          glow: 'rgba(245, 158, 11, 0.25)',
        },
        danger: {
          DEFAULT: '#EF4444',
          muted: 'rgba(239, 68, 68, 0.12)',
        },
        border: {
          subtle: 'rgba(255, 255, 255, 0.08)',
          glow: 'rgba(16, 185, 129, 0.35)',
        },
      },
      fontFamily: {
        headline: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'inner-box': '12px',
        'outer-card': '24px', // Concentric: 12px inner + 12px padding = 24px outer
      },
      animation: {
        'shimmer': 'shimmer 2.5s infinite linear',
        'star-movement-top': 'star-movement-top 6s linear infinite alternate',
        'star-movement-bottom': 'star-movement-bottom 6s linear infinite alternate',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'star-movement-top': {
          '0%': { transform: 'translateX(0%)', opacity: '1' },
          '100%': { transform: 'translateX(100%)', opacity: '0' },
        },
        'star-movement-bottom': {
          '0%': { transform: 'translateX(100%)', opacity: '1' },
          '100%': { transform: 'translateX(0%)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
