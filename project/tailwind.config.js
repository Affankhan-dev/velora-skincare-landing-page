/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F5F0E7',
        cream: '#FBF9F5',
        sage: {
          DEFAULT: '#A3AD91',
          light: '#BCC3AD',
          dark: '#8B9776',
        },
        forest: {
          DEFAULT: '#354638',
          light: '#455B49',
          dark: '#283629',
        },
        espresso: '#403A32',
        champagne: '#D6B995',
        champagneLight: '#E6D3B5',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', '"Manrope"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
        wordmark: '0.42em',
      },
      maxWidth: {
        editorial: '1440px',
      },
      animation: {
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'scale-in': 'scaleIn 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(1.06)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
