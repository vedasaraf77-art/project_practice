// /** @type {import('tailwindcss').Config} */
// export default {
//   // Add the darkMode property here!
//   darkMode: 'class', // <--- This is the essential configuration
  
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

module.exports = {
  darkMode: 'class', // Enables manual toggling
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {},
  },
  plugins: [],
}