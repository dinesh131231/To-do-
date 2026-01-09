/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily:{
        'str':["Benguiat bold","sans-serif"],
      },
     backgroundImage:{
      'image':"url('/bg.png')",
     },
    
    },
  },
  plugins: [],
}
