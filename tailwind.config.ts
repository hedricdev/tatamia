import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          // Preto operação — dominant
          fg: '#141414',
          'fg-soft': 'rgba(20,20,20,0.85)',
          'fg-muted': 'rgba(20,20,20,0.55)',
          'fg-faint': 'rgba(20,20,20,0.08)',
          'fg-medium': 'rgba(20,20,20,0.15)',

          // Vermelho sinal — accent (max 10%)
          accent: '#D63838',
          'accent-soft': 'rgba(214,56,56,0.1)',

          // Off white — neutral
          bg: '#F8F8F6',
          'bg-soft': 'rgba(248,248,246,0.85)',
          'bg-muted': 'rgba(248,248,246,0.55)',

          // Dark mode (inverted blocks)
          dark: '#141414',
          'dark-fg': '#F8F8F6',
        },
      },
      fontFamily: {
        display: ['Bricolage Grotesque', 'system-ui', 'sans-serif'],
        sans: ['Bricolage Grotesque', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // Custom hero scale
        'hero-sm': ['clamp(2.5rem, 8vw, 4rem)', { lineHeight: '0.98', letterSpacing: '-0.03em' }],
        'hero': ['clamp(3rem, 10vw, 6rem)', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
        'hero-lg': ['clamp(3.5rem, 12vw, 7.5rem)', { lineHeight: '0.95', letterSpacing: '-0.045em' }],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.02em',
        wide: '0.08em',
        wider: '0.12em',
        widest: '0.2em',
      },
      maxWidth: {
        prose: '65ch',
      },
    },
  },
  plugins: [],
} satisfies Config;
