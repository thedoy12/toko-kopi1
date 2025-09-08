/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', "serif"],
        poppins: ['Poppins', "sans-serif"],
      },
      animation: {
        'spin-slow': 'spin 10s linear infinite', // animasi custom
      },
    },
  },
  plugins: [],
}
