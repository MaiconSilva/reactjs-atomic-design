/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Atomic Panel Brand Colors - Darker Slate
        brand: {
          white: '#E2E8F0',
          sky: '#94A3B8',
          slate: '#64748B',
          steel: '#475569',
          dark: '#334155',
          darker: '#1E293B',
          // Legacy mappings
          blue: '#94A3B8',
          'blue-dark': '#64748B',
          cyan: '#475569',
        },
        sidebar: {
          bg: '#475569',
          active: '#334155',
          hover: 'rgba(51, 65, 85, 0.5)',
          text: '#E2E8F0',
          border: '#334155',
        },
        page: {
          bg: '#CBD5E1',
        },
        card: {
          bg: '#E2E8F0',
          'blue-tint': '#94A3B8',
          'green-tint': '#64748B',
        },
        text: {
          primary: '#1E293B',
          secondary: '#334155',
          muted: '#64748B',
        },
        border: {
          DEFAULT: '#94A3B8',
        },
        status: {
          success: '#059669',
          info: '#94A3B8',
          warning: '#B45309',
          danger: '#B91C1C',
        },
        // Refined Corporate Palette - Precision Administrative 2.0 (Legacy)
        surface: {
          DEFAULT: '#fafbfc',
          elevated: '#ffffff',
          sunken: '#f5f6f8',
          overlay: 'rgba(255, 255, 255, 0.95)',
        },
        ink: {
          DEFAULT: '#0a0a0b',
          muted: '#6b7280',
          subtle: '#9ca3af',
          inverse: '#ffffff',
        },
        accent: {
          cobalt: '#2563eb',
          cobaltGlow: 'rgba(37, 99, 235, 0.15)',
          cobaltSubtle: 'rgba(37, 99, 235, 0.08)',
          success: '#059669',
          warning: '#d97706',
          danger: '#dc2626',
          dangerSubtle: 'rgba(220, 38, 38, 0.08)',
        },
        structure: {
          border: '#e5e7eb',
          divider: '#f3f4f6',
          focus: '#2563eb',
        },
        // Legacy color mappings for compatibility
        'surface-dim': '#e5e7eb',
        'surface-bright': '#fafbfc',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f5f6f8',
        'surface-container': '#f3f4f6',
        'surface-container-high': '#e5e7eb',
        'surface-container-highest': '#d1d5db',
        'surface-variant': '#e5e7eb',
        'on-surface': '#0a0a0b',
        'on-surface-variant': '#6b7280',
        'inverse-surface': '#1f2937',
        'inverse-on-surface': '#f9fafb',
        outline: '#d1d5db',
        'outline-variant': '#e5e7eb',
        primary: '#0a0a0b',
        'on-primary': '#ffffff',
        secondary: '#2563eb',
        'on-secondary': '#ffffff',
        error: '#dc2626',
        'on-error': '#ffffff',
        'error-container': 'rgba(220, 38, 38, 0.08)',
      },
      fontFamily: {
        // Distinctive typography pairing
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Geist"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        // Legacy mappings
        h1: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        h2: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        'body-main': ['"Geist"', 'system-ui', 'sans-serif'],
        'label-bold': ['"Geist"', 'system-ui', 'sans-serif'],
        'data-mono': ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        // Refined type scale with better rhythm
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.8125rem', { lineHeight: '1.25rem' }],
        base: ['0.9375rem', { lineHeight: '1.5rem' }],
        lg: ['1.0625rem', { lineHeight: '1.625rem' }],
        xl: ['1.25rem', { lineHeight: '1.875rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.02em' }],
        '3xl': ['1.875rem', { lineHeight: '2.375rem', letterSpacing: '-0.02em', fontWeight: '600' }],
        // Legacy mappings
        h1: ['1.875rem', { lineHeight: '2.375rem', letterSpacing: '-0.02em', fontWeight: '700' }],
        h2: ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-main': ['0.9375rem', { lineHeight: '1.5rem', fontWeight: '400' }],
        'label-bold': ['0.75rem', { lineHeight: '1rem', fontWeight: '600', letterSpacing: '0.02em' }],
        'data-mono': ['0.875rem', { lineHeight: '1.375rem', fontWeight: '500' }],
      },
      spacing: {
        '3xs': '0.125rem',
        '2xs': '0.25rem',
        xs: '0.5rem',
        sm: '0.75rem',
        base: '1rem',
        md: '1.25rem',
        lg: '1.5rem',
        xl: '2rem',
        '2xl': '2.5rem',
        '3xl': '3rem',
        // Legacy mappings
        gutter: '1.25rem',
        'container-max': '1440px',
      },
      borderRadius: {
        '2xs': '0.125rem',
        xs: '0.25rem',
        sm: '0.375rem',
        base: '0.5rem',
        md: '0.625rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.25rem',
        full: '9999px',
      },
      maxWidth: {
        'container-max': '1440px',
        'prose-narrow': '65ch',
      },
      boxShadow: {
        'elevation-1': '0 1px 2px 0 rgb(0 0 0 / 0.04), 0 1px 1px -1px rgb(0 0 0 / 0.02)',
        'elevation-2': '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
        'elevation-3': '0 4px 6px -1px rgb(0 0 0 / 0.06), 0 2px 4px -2px rgb(0 0 0 / 0.04)',
        'focus-ring': '0 0 0 3px rgba(37, 99, 235, 0.15)',
      },
      transitionTimingFunction: {
        'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'ease-in-out-spring': 'cubic-bezier(0.68, -0.3, 0.32, 1.3)',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '250': '250ms',
        '300': '300ms',
        '400': '400ms',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-out-expo',
        'slide-up': 'slideUp 300ms ease-out-expo',
        'slide-down': 'slideDown 250ms ease-out-expo',
        'scale-in': 'scaleIn 200ms ease-out-expo',
        'pulse-subtle': 'pulseSubtle 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
}
