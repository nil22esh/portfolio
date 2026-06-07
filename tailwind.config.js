/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        dark: {
          bg:      '#0a0a0f',
          bg2:     '#111118',
          bg3:     '#16161f',
          bg4:     '#1e1e2a',
          surface: '#1a1a24',
          border:  '#2a2a3a',
          border2: '#3a3a4e',
        },
        light: {
          bg:      '#f8f8fc',
          bg2:     '#f2f2f8',
          bg3:     '#eaeaf4',
          surface: '#ffffff',
          border:  '#d8d8e8',
        },
        accent: {
          DEFAULT: '#6c63ff',
          violet:  '#a78bfa',
          cyan:    '#38bdf8',
        },
        status: {
          green: '#22d3a4',
          amber: '#f59e0b',
          red:   '#f87171',
        },
      },
      animation: {
        'pulse-slow':   'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'float':        'float 6s ease-in-out infinite',
        'gradient-x':  'gradient-x 8s ease infinite',
        'fade-in-up':  'fadeInUp 0.6s ease forwards',
        'spin-slow':   'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        'gradient-x': {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%':     { backgroundPosition: '100% 50%' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundSize: {
        '200': '200% 200%',
      },
      boxShadow: {
        'glow':      '0 0 24px rgba(108,99,255,0.25)',
        'glow-lg':   '0 0 48px rgba(108,99,255,0.35)',
        'card':      '0 4px 24px rgba(0,0,0,0.2)',
        'card-hover':'0 16px 48px rgba(108,99,255,0.15)',
      },
    },
  },
  plugins: [],
}
