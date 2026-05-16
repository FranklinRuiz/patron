/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        serif: ['Georgia', 'Cambria', 'serif'],
      },
      colors: {
        paper: {
          50:  '#fdfcfa',   // blanco cálido, casi marfil
          100: '#f7f5f0',   // papel ligero
          200: '#ece9e2',   // papel medio
          300: '#ddd9d0',   // borde suave
          400: '#c8c3b8',   // borde más marcado
        },
        ink: {
          900: '#1a1916',   // tinta oscura
          700: '#3d3b35',   // texto principal
          500: '#6b6860',   // texto secundario
          400: '#8c8880',   // texto apagado
          300: '#b0ada6',   // placeholder
        },
        accent: {
          700: '#2d4a7a',   // azul tinta oscuro
          600: '#3d5f9a',   // azul tinta
          500: '#4f74b8',   // azul medio
          200: '#c8d8f0',   // azul muy claro
          100: '#e8f0fa',   // azul casi blanco
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.2s ease-out',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' },                              to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(6px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      boxShadow: {
        'card':    '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
        'card-hover': '0 4px 12px 0 rgb(0 0 0 / 0.08), 0 2px 4px -1px rgb(0 0 0 / 0.04)',
        'search':  '0 2px 8px 0 rgb(0 0 0 / 0.07), 0 1px 3px -1px rgb(0 0 0 / 0.05)',
      },
    },
  },
  plugins: [],
}
