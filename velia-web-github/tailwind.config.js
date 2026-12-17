/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './app.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Tokens semánticos basados en variables CSS (ver src/index.css).
        // Cambian automáticamente entre modo claro y modo oscuro (clase .dark en <html>).
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        graphite: 'rgb(var(--c-graphite) / <alpha-value>)',
        mist: 'rgb(var(--c-mist) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        panel: 'rgb(var(--c-panel) / <alpha-value>)',
        velia: {
          DEFAULT: '#2B6BFF',
          50: '#EEF4FF',
          100: '#DBE8FF',
          400: '#6EA8FF',
          500: '#2B6BFF',
          600: 'rgb(var(--c-velia-600) / <alpha-value>)',
          700: 'rgb(var(--c-velia-700) / <alpha-value>)',
          800: '#1B46C4',
        },
      },
      fontFamily: {
        sans: ['Satoshi', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      maxWidth: {
        shell: '1360px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,17,20,0.04), 0 12px 32px -12px rgba(16,17,20,0.12)',
        'card-hover': '0 2px 4px rgba(16,17,20,0.05), 0 28px 60px -20px rgba(16,17,20,0.22)',
        glow: '0 0 0 1px rgba(43,107,255,0.35), 0 12px 40px -8px rgba(43,107,255,0.45)',
        device: '0 50px 100px -30px rgba(16,17,20,0.45), 0 30px 60px -30px rgba(16,17,20,0.35)',
      },
      keyframes: {
        'scan-x': {
          '0%': { transform: 'translateX(-10%)', opacity: '0' },
          '12%': { opacity: '1' },
          '88%': { opacity: '1' },
          '100%': { transform: 'translateX(110%)', opacity: '0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.55)', opacity: '0.7' },
          '100%': { transform: 'scale(1.9)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'dash-flow': {
          to: { strokeDashoffset: '-240' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'scan-x': 'scan-x 5.5s cubic-bezier(0.45, 0, 0.55, 1) infinite',
        'pulse-ring': 'pulse-ring 2.8s cubic-bezier(0.2, 0.6, 0.3, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
        'dash-flow': 'dash-flow 4s linear infinite',
        blink: 'blink 1.8s ease-in-out infinite',
        'spin-slow': 'spin-slow 14s linear infinite',
      },
    },
  },
  plugins: [],
}
