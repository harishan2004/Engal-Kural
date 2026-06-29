/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Engal Kural brand palette
        primary: {
          DEFAULT: '#0F4C81',
          50: '#E6EEF5',
          100: '#C2D4E5',
          200: '#8FAACE',
          300: '#5C80B6',
          400: '#2F5D9D',
          500: '#0F4C81',
          600: '#0D3F6E',
          700: '#0A3259',
          800: '#072643',
          900: '#041A2D',
        },
        secondary: {
          DEFAULT: '#F4B400',
          50: '#FEF7E0',
          100: '#FDEAB1',
          200: '#FCDD83',
          300: '#FBD054',
          400: '#FAC326',
          500: '#F4B400',
          600: '#D69D00',
          700: '#9F7500',
          800: '#6B4E00',
          900: '#382900',
        },
        accent: {
          DEFAULT: '#22C55E',
          50: '#E7F8EE',
          100: '#C2EED1',
          200: '#85DDA8',
          300: '#4DCC83',
          400: '#22C55E',
          500: '#16A34A',
          600: '#128A3E',
          700: '#0E6E32',
          800: '#0A5326',
          900: '#053716',
        },
        bg: {
          DEFAULT: '#FAFAFA',
          soft: '#F5F7FA',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        tamil: ['"Noto Sans Tamil"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(15, 76, 129, 0.08)',
        card: '0 8px 30px -4px rgba(15, 76, 129, 0.10)',
        glow: '0 0 40px rgba(244, 180, 0, 0.25)',
        glass: '0 8px 32px 0 rgba(15, 76, 129, 0.12)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'gradient': 'gradient 8s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'blob': 'blob 12s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(30px,-50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px,20px) scale(0.9)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}