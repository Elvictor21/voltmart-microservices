/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#14213D',
          dark: '#0B1323',
          light: '#1e2f54',
        },
        accent: {
          DEFAULT: '#FCA311',
          hover: '#e5920a',
          light: '#fef3c7',
        },
        page: '#F8F9FA',
        slate: {
          muted: '#64748B',
        },
        success: {
          DEFAULT: '#16A34A',
          light: '#DCFCE7',
          dark: '#15803D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
