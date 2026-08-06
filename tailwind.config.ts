import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'navy-dark': '#0B1220',
        'navy-panel': '#121B2E',
        'navy-border': '#1E293F',
        'fog-white': '#E9EDF5',
        'steel-muted': '#8793AA',
        'amber-beacon': '#F5A623',
        'teal-signal': '#38D9C9',
        'coral-error': '#FF6B6B',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-fraunces)', 'ui-serif', 'Georgia', 'serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
