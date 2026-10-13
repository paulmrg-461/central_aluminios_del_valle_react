/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        'open-sans': ['Open Sans', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#FFF8E1',
          100: '#FFECB3',
          200: '#FFD54F',
          400: '#FFC107',
          500: '#FFB300',
          600: '#FF8F00',
          700: '#E65100',
        },
        accent: {
          50: '#FFEBEE',
          100: '#FFCDD2',
          400: '#E57373',
          500: '#D32F2F',
          600: '#C62828',
          700: '#B71C1C',
        },
        surface: {
          light: '#FFFFFF',
          muted: '#F8FAFC',
          dark: '#0F172A',
          'dark-elevated': '#1E293B',
        },
      },
      spacing: {
        18: '4.5rem',
        112: '28rem',
        128: '32rem',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.08)',
        'card-hover': '0 10px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        'focus-ring': '0 0 0 3px rgb(255 193 7 / 0.45)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
