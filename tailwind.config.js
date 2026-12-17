/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        night: '#061a14',
        pine: '#124e39',
        grinch: '#3f9b6d',
        cream: '#fff6e5',
        holly: '#c93535',
        gold: '#eac25e',
      },
      backgroundImage: {
        'custom-pattern': "url('/background.jpg')",
      },
    },
  },
  plugins: [],
};
