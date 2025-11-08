import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif']
      },
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81'
        },
        accent: '#06b6d4'
      },
      boxShadow: {
        soft: '0 30px 60px -35px rgba(79, 70, 229, 0.35)',
        card: '0 20px 45px -25px rgba(15, 23, 42, 0.25)'
      },
      backgroundImage: {
        'radial-hero':
          'radial-gradient(circle at top right, rgba(99, 102, 241, 0.18), transparent 55%)'
      }
    }
  },
  plugins: [require('@headlessui/tailwindcss')]
}

export default config


