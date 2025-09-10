/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      keyframes:{
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '50%': { transform: 'translateX(4px)' },
          '75%': { transform: 'translateX(-4px)' },
        }
      },
      animation: {
        shake: 'shake 0.5s ease-in-out',
      },
      colors: {
        fashionBg: '#fef4f2',     // Soft elegant background
        fashionAccent: '#eeb7b1', // For buttons, highlights
        fashionText: '#3e3e3e',   // Elegant dark gray text
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif']
      },
    },
  },
  plugins: [],
}
