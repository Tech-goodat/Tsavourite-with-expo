/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors:{

        lime:{
          100: '#F7FEE7',
        }
      },
      fontFamily: {
        averia: ['AverialLibre-Regular'],
        averiaBold: ['AverialLibre-Bold'],
      },
    },
  },
  plugins: [],
}