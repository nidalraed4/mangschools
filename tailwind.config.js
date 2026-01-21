/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px', // Extra small devices
      },
      colors: {
        // Primary Color (60%) - #EFF0F5 for backgrounds
        primary: {
          50: '#EFF0F5',
          100: '#DFE1EB',
          200: '#BFC3D7',
          300: '#9FA5C3',
          400: '#7F87AF',
          500: '#5F699B',
          600: '#4C547C',
          700: '#393F5D',
          800: '#262A3E',
          900: '#13151F',
        },
        // Secondary Color (30%) - #7786B1 (buttons/interactive) + #222430 (dark)
        secondary: {
          50: '#E8EBF2',
          100: '#D1D7E5',
          200: '#A3AFCB',
          300: '#8A9BBF',
          400: '#7786B1',
          500: '#7786B1', // Main button color
          600: '#65739A', // Slightly darker for hover
          700: '#526085',
          800: '#3E4D70',
          900: '#222430', // Dark secondary for active/dark elements
        },
        // Accent Color (10%) - #E67648 for highlights
        accent: {
          50: '#FDF2ED',
          100: '#FBE5DB',
          200: '#F7CBB7',
          300: '#F3B193',
          400: '#EB976F',
          500: '#E67648', // Main accent
          600: '#B85E3A',
          700: '#8A472B',
          800: '#5C2F1D',
          900: '#2E180E',
        },
      },
      fontFamily: {
        sans: ['Tajawal', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 8px -2px rgba(0, 0, 0, 0.08), 0 4px 16px -4px rgba(0, 0, 0, 0.06)',
        'medium': '0 4px 12px -2px rgba(0, 0, 0, 0.1), 0 8px 24px -4px rgba(0, 0, 0, 0.08)',
        'strong': '0 8px 24px -4px rgba(0, 0, 0, 0.12), 0 16px 48px -8px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'shimmer': 'shimmer 1.5s infinite',
        'ripple': 'ripple 0.6s linear',
        'slide-up': 'slideUp 0.3s ease-out forwards',
        'bounce-in': 'bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards',
        'scale-in': 'scaleIn 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
        'fade-in': 'fadeIn 0.2s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 4s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { 'background-position': '-1000px 0' },
          '100%': { 'background-position': '1000px 0' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '60%': { transform: 'scale(1.1)', opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

