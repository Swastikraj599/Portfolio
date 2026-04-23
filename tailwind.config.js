/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: { DEFAULT: '#6B1F2A', light: '#8B2D3E', dark: '#4A1219' },
        navy: { DEFAULT: '#1A2744', light: '#243358' },
        gold: { DEFAULT: '#C9A84C', light: '#E8C97A', dark: '#8B6E28' },
        forest: '#1E3A2F',
        cyan: { DEFAULT: '#00E5FF', dim: '#00B8CC' },
        violet: '#9D4EDD',
        silver: '#C8D6E5',
        parchment: '#F5EDD6',
        ink: '#1A1208',
        'bg-dark': '#0D0D15',
        'bg-mid': '#12121E',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        mono: ['"Roboto Mono"', 'monospace'],
      },
      backgroundImage: {
        'damask': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23C9A84C' fill-opacity='0.04'%3E%3Cpath d='M30 0C13.43 0 0 13.43 0 30s13.43 30 30 30 30-13.43 30-30S46.57 0 30 0zm0 58C14.536 58 2 45.464 2 30S14.536 2 30 2s28 12.536 28 28-12.536 28-28 28z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      animation: {
        'glitch-scan': 'glitch-scan 8s linear infinite',
        'holo-pulse': 'holo-pulse 2s ease-in-out infinite',
        'fade-up': 'fade-up 0.8s ease forwards',
      },
      keyframes: {
        'glitch-scan': { '0%': { top: '20%' }, '100%': { top: '85%' } },
        'holo-pulse': { '0%, 100%': { opacity: '0.4' }, '50%': { opacity: '1' } },
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
