/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FFFFFF',
        'background-alt': '#FBFBFA',
        base: '#1A1A1A',
        accent: '#E65C00',
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'sans-serif'],
        serif: ['Kazimir', 'Pragmatica', 'serif'],
      },
      borderRadius: {
        'smooth': '16px',
      }
    },
  },
  plugins: [],
}
