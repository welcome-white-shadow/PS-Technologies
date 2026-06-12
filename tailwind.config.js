/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef3fb',
          100: '#dce6f7',
          200: '#b8cdee',
          300: '#8eace2',
          400: '#5b81cf',
          500: '#2f57b0',
          600: '#1d63d2',
          700: '#1a47a0',
          800: '#13316d',
          900: '#0b1e4d',
          950: '#06122f',
        },
        brand: {
          blue: '#1d63d2',
          bright: '#2d7ff9',
          navy: '#0b1e4d',
          ink: '#06122f',
          sky: '#38bdf8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'grid-navy':
          'linear-gradient(rgba(29,99,210,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(29,99,210,0.06) 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(45,127,249,0.5)',
        card: '0 20px 50px -20px rgba(11,30,77,0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
