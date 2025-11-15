/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      perspective: {
        '1000': '1000px',
      },
      colors: {
        primaryColor: "#0067FF",
        yellowColor: "#FEB60D",
        purpleColor: "#9771FF",
        irisBlueColor: "#01B5C5",
        headingColor: "#181A1E",
        textColor: "#4E545F",
      },
      boxShadow: {
        panelShadow: "rgba(17, 12, 46, 0.15) 0px 48px 100px 0px",
        bubble: "0 4px 12px rgba(0,0,0,0.08)",
        popup: "0 10px 30px rgba(0,0,0,0.1)",
      },
      animation: {
        'slide-up-fade': 'slideUpFade 0.4s ease-out',
        'fade-in': 'fadeIn 0.5s ease-in',
        'bounce-in': 'bounceIn 0.6s ease',
        'typing': 'typing 1.2s infinite',
      },
      keyframes: {
        slideUpFade: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceIn: {
          '0%': {
            transform: 'scale(0.8)',
            opacity: '0',
          },
          '60%': {
            transform: 'scale(1.05)',
            opacity: '1',
          },
          '100%': {
            transform: 'scale(1)',
          },
        },
        typing: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  plugins: [require('tailwind-scrollbar-hide')],
};
