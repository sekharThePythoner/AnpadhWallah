/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aw: {
          purple: {
            DEFAULT: '#6C45D9',
            dark: '#5834BF',
            light: '#8862F0',
            50: '#F4F0FF',
            100: '#E9E0FF',
            200: '#D5C4FF'
          },
          orange: {
            DEFAULT: '#FF8735',
            dark: '#E06D1E',
            light: '#FFA665',
            50: '#FFF5EE'
          },
          dark: '#191D20',
          darker: '#111416',
          sidebar: '#1E2328',
          card: '#F8F8FA',
          surface: '#FFFFFF',
          text: '#202124',
          muted: '#5F6368',
          border: '#E8EAED',
          borderSubtle: '#F1F3F4'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'aw-card': '0 2px 8px -2px rgba(0, 0, 0, 0.05), 0 1px 4px -1px rgba(0, 0, 0, 0.04)',
        'aw-hover': '0 12px 24px -6px rgba(108, 69, 217, 0.12), 0 4px 8px -2px rgba(0, 0, 0, 0.05)',
        'aw-modal': '0 20px 40px -10px rgba(25, 29, 32, 0.25)',
      }
    },
  },
  plugins: [],
}
