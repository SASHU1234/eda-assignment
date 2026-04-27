/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#121212",
        card: "#1E1E1E",
        lime: {
          400: "#D4FF14",
          500: "#B8E600"
        },
        orange: {
          500: "#FF8A00",
        },
        crimson: {
          500: "#FF3B30",
        },
        deepblue: {
          500: "#4F46E5",
        }
      },
      fontFamily: {
        sans: ['Satoshi', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        '3xl': '1.5rem',
      }
    },
  },
  plugins: [],
}
