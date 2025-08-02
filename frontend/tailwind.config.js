export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      blur:{
         '3xl': '80px',
      },
      keyframes: {
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(100px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(100px) rotate(-360deg)' },
        },
         slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-30%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%, 100%': {
            boxShadow: '0 0 10px #ec4899, 0 0 20px #ec4899',
          },
          '50%': {
            boxShadow: '0 0 25px #ec4899, 0 0 50px #ec4899',
          },
          gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        }
      },
    },
      animation: {
         orbit: 'orbit 8s linear infinite',
         slideDown: 'slideDown 0.8s ease-out forwards',
        glow: 'glow 2s ease-in-out infinite',
        gradient: 'gradient 4s linear infinite',
      },
    },
  },
  plugins: [],
}