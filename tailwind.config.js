/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        slate: {
          350: '#cbd5e1',
          450: '#64748b',
          455: '#475569',
          850: '#1e293b',
        },
        emerald: {
          450: '#34d399',
          650: '#059669',
          750: '#047857',
          850: '#064e3b',
          855: '#022c22',
        },
        teal: {
          650: '#0d9488',
          750: '#0f766e',
          850: '#115e59',
        },
        red: {
          650: '#dc2626',
          750: '#b91c1c',
        },
        blue: {
          850: '#1e3a8a',
        }
      }
    },
  },
  plugins: [],
}

