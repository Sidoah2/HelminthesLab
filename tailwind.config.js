/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '2rem',
        lg: '4rem',
        xl: '6rem',
        '2xl': '8rem',
      },
    },
    extend: {
      screens: {
        '2xl': '1536px',
      },
      colors: {
        scientific: {
          bg: '#0a0a0c',
          surface: '#16161a',
          primary: '#10b981',
          secondary: '#10b981',
          accent: '#6366f1',
          text: '#f9fafb',
          muted: '#94a3b8',
        },
      },
      fontFamily: {
        scientific: ['Inter', 'Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
