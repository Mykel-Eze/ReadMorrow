import type { Config } from 'tailwindcss';

/** Wrap a CSS variable holding an "R G B" triplet so Tailwind can apply opacity. */
const rgb = (variable: string) => `rgb(var(${variable}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Raw brand palette (use sparingly — prefer semantic aliases below)
        ink: rgb('--color-ink'),
        evergreen: rgb('--color-evergreen'),
        sage: {
          DEFAULT: rgb('--color-sage'),
          light: rgb('--color-sage-light'),
          mist: rgb('--color-sage-mist'),
        },
        saffron: rgb('--color-saffron'),
        terracotta: rgb('--color-terracotta'),
        parchment: {
          DEFAULT: rgb('--color-parchment'),
          warm: rgb('--color-parchment-warm'),
        },

        // Semantic aliases (theme-aware) — use these in components
        bg: rgb('--bg'),
        surface: {
          DEFAULT: rgb('--surface'),
          2: rgb('--surface-2'),
        },
        border: rgb('--border'),
        text: {
          DEFAULT: rgb('--text'),
          muted: rgb('--text-muted'),
          'on-light': rgb('--text-on-light'),
        },
        primary: {
          DEFAULT: rgb('--primary'),
          fg: rgb('--primary-fg'),
        },
        accent: {
          DEFAULT: rgb('--accent'),
          fg: rgb('--accent-fg'),
          warm: rgb('--accent-warm'),
        },
        success: rgb('--success'),
        warning: rgb('--warning'),
        danger: rgb('--danger'),
        field: {
          DEFAULT: rgb('--field'),
          border: rgb('--field-border'),
        },
      },
      spacing: {
        // iOS safe-area insets — see the `--safe-*` vars in styles/index.css.
        'safe-top': 'var(--safe-top)',
        'safe-bottom': 'var(--safe-bottom)',
        'safe-left': 'var(--safe-left)',
        'safe-right': 'var(--safe-right)',
      },
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Literata Variable"', 'ui-serif', 'Georgia', 'serif'],
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgb(0 0 0 / 0.18), 0 8px 24px -8px rgb(0 0 0 / 0.25)',
        lift: '0 8px 30px -6px rgb(0 0 0 / 0.35)',
        glow: '0 0 0 1px rgb(var(--accent) / 0.35), 0 8px 24px -8px rgb(var(--accent) / 0.45)',
      },
      fontSize: {
        display: ['clamp(2.5rem, 6vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        h1: ['clamp(2rem, 4.5vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        h2: ['clamp(1.5rem, 3vw, 2rem)', { lineHeight: '1.15' }],
        h3: ['1.25rem', { lineHeight: '1.25' }],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        flicker: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.08)', opacity: '0.85' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.4s ease-out both',
        flicker: 'flicker 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
