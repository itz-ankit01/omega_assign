/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sidebar-gray': '#2D2D2D',
        'content-gray': '#F5F5F5',
        'magenta': '#E91E63',
        'pink-ring': '#E91E63',
      },
    },
  },
  plugins: [],
}

