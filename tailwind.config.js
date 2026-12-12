/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          950: '#05080f',
          900: '#0a0f1c',
          850: '#0d1424',
          800: '#111a2e',
          700: '#1a2740',
          600: '#253553',
          500: '#334868',
        },
        gold: {
          200: '#f7e6b0',
          300: '#f0d27a',
          400: '#e6bd4e',
          500: '#d9a52f',
          600: '#b8821c',
          700: '#8f6212',
        },
        accent: {
          teal: '#2dd4bf',
          crimson: '#e0455e',
          success: '#34d399',
          warning: '#fbbf24',
          error: '#f87171',
        },
      },
      fontFamily: {
        display: ['"Archivo"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'radial-flood': 'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(230,189,78,0.14), transparent 65%)',
        'glass': 'linear-gradient(160deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))',
      },
      boxShadow: {
        'gold-glow': '0 0 32px -8px rgba(230,189,78,0.45)',
        'panel': '0 8px 40px -12px rgba(0,0,0,0.6)',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        shimmer: 'shimmer 3.2s linear infinite',
      },
    },
  },
  plugins: [],
};
