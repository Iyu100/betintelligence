/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        'brand-900': '#03070f',
        'brand-800': '#060d1a',
        'brand-700': '#0a1425',
        'brand-600': '#0f1c32',
        'brand-500': '#152540',
        'brand-400': '#1c304f',
        'brand-300': '#24405e',
        'orange':    '#ff5c1a',
        'orange-dim':'rgba(255,92,26,0.12)',
        'blue-acc':  '#4f8ef7',
        'green-acc': '#10b981',
        'yellow-acc':'#f59e0b',
        'red-acc':   '#ef4444',
        'txt-100':   '#f0f6ff',
        'txt-400':   '#8ba3c4',
        'txt-700':   '#4a6380',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'mesh': 'radial-gradient(ellipse 80% 60% at 10% 90%, rgba(255,92,26,0.08) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 90% 10%, rgba(79,142,247,0.08) 0%, transparent 60%)',
      },
      keyframes: {
        fadeUp:   { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:   { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        barFill:  { '0%': { width: '0%' }, '100%': { width: 'var(--w)' } },
        orbPulse: { '0%,100%': { transform: 'scale(1)', opacity: '0.6' }, '50%': { transform: 'scale(1.08)', opacity: '0.9' } },
        shimmer:  { '0%': { backgroundPosition: '-400px 0' }, '100%': { backgroundPosition: '400px 0' } },
        countIn:  { '0%': { opacity: '0', transform: 'scale(0.7)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
      },
      animation: {
        'fade-up':    'fadeUp 0.5s ease-out both',
        'fade-in':    'fadeIn 0.4s ease-out both',
        'bar-fill':   'barFill 1.2s cubic-bezier(0.22, 1, 0.36, 1) both',
        'orb-pulse':  'orbPulse 6s ease-in-out infinite',
        'shimmer':    'shimmer 1.6s linear infinite',
        'count-in':   'countIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both',
      },
    },
  },
  plugins: [],
}
