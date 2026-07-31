/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      colors: {
        // Semantic color mapping for Enterprise theme
        surface: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          900: '#18181b',
          950: '#09090b',
        },
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb', // Primary
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
      },
      boxShadow: {
        // Crisp, enterprise-style shadows (Notion/Linear style)
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'elevated': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
        'floating': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.04)',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            maxWidth: '65ch',
            color: theme('colors.surface.800'),
            lineHeight: '1.6',
            h1: {
              fontWeight: '700',
              letterSpacing: '-0.025em',
              color: theme('colors.surface.950'),
            },
            h2: {
              fontWeight: '600',
              letterSpacing: '-0.015em',
              color: theme('colors.surface.900'),
            },
            h3: {
              fontWeight: '600',
              color: theme('colors.surface.900'),
            },
            strong: {
              color: theme('colors.surface.900'),
              fontWeight: '600',
            },
            code: {
              color: theme('colors.brand.600'),
              backgroundColor: theme('colors.brand.50'),
              padding: '0.125rem 0.25rem',
              borderRadius: '0.25rem',
              fontWeight: '500',
              fontSize: '0.875em',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
          },
        },
        invert: {
          css: {
            color: theme('colors.surface.300'),
            h1: { color: theme('colors.surface.50') },
            h2: { color: theme('colors.surface.100') },
            h3: { color: theme('colors.surface.100') },
            strong: { color: theme('colors.surface.100') },
            code: {
              color: theme('colors.brand.300'),
              backgroundColor: 'rgba(59, 130, 246, 0.15)',
            },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
